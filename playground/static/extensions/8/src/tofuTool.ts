import { ExtensionContext, Uri } from 'vscode';

/** The `aws-emulator-wasip3` extension's cross-extension API - see that package's `extension.ts`. */
interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview3ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

/**
 * Subcommands that call the built-in `aws` provider's S3 API (see
 * `opentofu/internal/command/aws_provider.go`) and therefore need the
 * emulator wired up. `init`/`fmt`/`validate`/`version`/`console`/`show`
 * never reach the provider's network calls - `init` in particular needs
 * no network at all here, since the provider is an in-process builtin
 * (`terraform.io/builtin/aws`), not something `init` has to download.
 */
const EMULATOR_COMMANDS = new Set(['plan', 'apply', 'destroy', 'refresh', 'import']);

/** Go's CLI arg handling treats `os.Args[0]` as the program name, same convention as Rust's `clap` (see `awsCliTool.ts`'s `PROGRAM_NAME`) - without this, `os.Args[1:]` is one short and the real first argument gets dropped. */
const PROGRAM_NAME = 'tofu';

function emulatorEnvironment(emulatorEndpoint: string): Record<string, string> {
	return {
		AWS_ENDPOINT_URL: emulatorEndpoint,
		AWS_REGION: 'us-east-1',
		AWS_ACCESS_KEY_ID: 'test',
		AWS_SECRET_ACCESS_KEY: 'test'
	};
}

/**
 * Runs the real OpenTofu CLI, compiled as a genuine WASI Preview 3
 * component (`componentize-go`, not `wasip1` core module - see
 * `opentofu/agents/wasip3-component-real-tofu.md` for how that's built
 * at all). bin/build-opentofu-wasip3.sh builds this component from
 * source and composes it (via `wac compose`, not `wac plug` - see that
 * script's own comment for why) together with `opentofu/components/
 * aws-provider`, a separate WASI component built from the same repo -
 * not vendored, not in-process, a real Component Model-linked
 * dependency, which is the WASI equivalent of OpenTofu's real
 * provider-execution model (separate OS processes via `go-plugin`).
 *
 * `plan`/`apply`/`destroy`/`refresh`/`import` are the only subcommands
 * that reach the `aws` provider component's real S3 calls; everything
 * else runs fully offline. Only providers with their own WASI component
 * (today: `aws`) are usable here at all - a real `terraform-provider-aws`
 * plugin (a native OS process over gRPC) can't run inside this sandbox.
 *
 * `componentize-go`'s async toolchain pins nearly all of `wasi:cli`/
 * `wasi:clocks`/`wasi:io`/`wasi:filesystem` to their classic WASI 0.2.x
 * shapes - only `wasi:cli/run`/`wasi:cli/exit` and `wasi:http` actually use
 * 0.3.0's async stream/future machinery (confirmed directly from the
 * transpiled component's `ImportObject` type). So instead of building one
 * `wasm2.preview3.createImportScope` (0.3.0-shaped throughout) and patching
 * individual import keys, `execute()` builds a `createPreview2ImportScope`
 * (0.2.x-shaped, the same API the aws-cli/cdk components use) for
 * everything, and overlays only `wasi:http/client`/`wasi:http/types` from a
 * real preview3 scope on top.
 *
 * This isn't just a shape fix: wasm-wasi-core's extension is bundled into
 * one file per platform (see its `package.json`'s `main`/`browser`
 * fields), so a `@bytecodealliance/preview2-shim` imported from outside
 * that bundle (e.g. by reaching into its `node_modules` directly, as this
 * file's history briefly did) produces resource classes (`InputStream`,
 * `Pollable`, ...) with a *different runtime identity* than the ones
 * wasm-wasi-core's own bundled copy constructs and checks `instanceof`
 * against internally - hence "Resource error: Not a valid ... resource."
 * `createPreview2ImportScope` sidesteps this entirely: every object it
 * returns comes from wasm-wasi-core's own bundle, so identity always
 * matches. (`@bytecodealliance/preview2-shim`'s `createCli`/
 * `createFilesystem` build an isolated namespace per call rather than
 * mutating a process-wide singleton, so running this preview2 scope
 * alongside the overlaid preview3 http scope - or alongside wasip3
 * commands like coreutils - needs no extra synchronization.)
 *
 * Preview3's `cli` shim (unlike wasip1) does support a real initial-cwd
 * concept, but webshell's own coreutils deliberately avoids relying on it
 * when bridged into the shell's shared, multi-mount `RootFileSystem` ("a
 * cwd equal to a preopen's mount name breaks path resolution" - see
 * coreUtils.ts). Side-stepping that entirely: mount only the shell's
 * current directory as this process's root, the same choice `tscTool.ts`
 * makes for the same reason.
 */
export class TofuTool {

	private readonly context: ExtensionContext;
	private readonly emulator: AwsEmulatorApi;
	private component: Promise<Preview3ComponentFactory<Record<string, unknown>>> | undefined;

	constructor(context: ExtensionContext, emulator: AwsEmulatorApi) {
		this.context = context;
		this.emulator = emulator;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('tofu', async (_command, args, cwd, stdio, rootFileSystem) => {
			return this.run(args, cwd, stdio, rootFileSystem);
		});
	}

	/** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives `tofu init`/`apply` this way after synthesizing. */
	public async run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		return this.execute(args, cwd, stdio, rootFileSystem);
	}

	private async getComponent(): Promise<Preview3ComponentFactory<Record<string, unknown>>> {
		if (this.component === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'opentofu-wasip3', 'tofu.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, vendored on demand - see
			// bin/build-opentofu-wasip3.sh) to exist just to typecheck this file.
			this.component = import(`${uri.toString()}`);
		}
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		// A `.gz`-suffixed name is jco's own signal that it compressed this
		// particular core module (`core_compression_cutoff`, tools/transpile's
		// own default of 40MB - tofu.core.wasm, the real tofu+aws-provider
		// build, always qualifies) - `CoreModuleLoader`'s signature never
		// changes, so a build that never crosses the cutoff never sees one.
		return async (name: string) => {
			const url = Uri.joinPath(extensionUri, 'wasm', 'opentofu-wasip3', name).toString();
			if (!name.endsWith('.gz')) {
				return WebAssembly.compileStreaming(fetch(url));
			}
			const response = await fetch(url);
			const decompressed = new globalThis.Response(response.body!.pipeThrough(new DecompressionStream('gzip')), {
				headers: { 'Content-Type': 'application/wasm' }
			});
			return WebAssembly.compileStreaming(decompressed);
		};
	}

	private async execute(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const subcommand = args[0] ?? '';
		const wasm2 = await Wasm2.load();
		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`tofu: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}

		const component = await this.getComponent();
		const needsEmulator = EMULATOR_COMMANDS.has(subcommand);
		if (needsEmulator) {
			await this.emulator.loadEmulator();
		}
		return wasm2.preview3.runCommand(
			component,
			this.getCoreModuleLoader(),
			async () => {
				const cli = {
					arguments: [PROGRAM_NAME, ...args],
					environment: needsEmulator ? emulatorEnvironment(this.emulator.EMULATOR_ENDPOINT) : {},
					// The process's root is the shell's cwd itself (see class doc),
					// so '/' is correct here and no arg needs rewriting.
					initialCwd: '/',
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				};
				const filesystem = {
					adapter: await wasm2.preview3.createFilesystemAdapter(),
					preopens: { '/': await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(cwdUri)) }
				};

				// Everything except http/clocks: see class doc for why this
				// component needs the classic (preview2) shapes almost
				// throughout.
				const preview2Scope = await wasm2.preview3.createPreview2ImportScope({ cli, filesystem });
				// Used for its real, async `wasi:http/client`/`wasi:http/types`,
				// and to patch `wasi:clocks/monotonic-clock` with a real
				// `waitFor`/`waitUntil` pair - jco's own sync-call bridge calls
				// those on this import, which `@bytecodealliance/preview2-shim`'s
				// clock never defines, only `@bytecodealliance/preview3-shim`'s
				// does (confirmed directly: without this, instantiation fails
				// with "unexpectedly undefined instance import 'waitFor'").
				// `createPreview2ImportScope`'s own import keys are unversioned
				// (confirmed directly: `wasi:clocks/monotonic-clock`, not
				// `.../monotonic-clock@0.2.12`) - whatever the host's own
				// lookup does with a component's versioned import name, it
				// resolves against that same unversioned key, so the patch
				// below has to target it too, not a versioned alias nobody
				// reads. Merged rather than replaced outright: the preview3
				// shim's clock object only adds `waitFor`/`waitUntil` - it
				// doesn't implement `subscribeDuration`/`subscribeInstant` at
				// all, which this component still needs from the preview2 one.
				const preview3Scope = await wasm2.preview3.createImportScope({ cli, filesystem });
				const monotonicClock = {
					...(preview2Scope.imports as Record<string, unknown>)['wasi:clocks/monotonic-clock'] as object,
					...(preview3Scope.imports as Record<string, unknown>)['wasi:clocks/monotonic-clock'] as object
				};
				return {
					imports: {
						...(preview2Scope.imports as Record<string, unknown>),
						'wasi:http/client': (preview3Scope.imports as Record<string, unknown>)['wasi:http/client'],
						'wasi:http/types': (preview3Scope.imports as Record<string, unknown>)['wasi:http/types'],
						'wasi:clocks/monotonic-clock': monotonicClock
					},
					dispose: async () => {
						await preview2Scope.dispose();
						await preview3Scope.dispose();
					}
				};
			}
		);
	}
}
