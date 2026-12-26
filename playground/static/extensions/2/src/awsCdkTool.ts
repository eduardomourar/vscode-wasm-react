import { ExtensionContext, Uri, workspace } from 'vscode';

/** The `aws-emulator-wasip3` extension's cross-extension API - see that package's `extension.ts`. */
interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

import type { Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview2ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

const WORKSPACE_MOUNT_POINT = '/workspace';
const TMP_MOUNT_POINT = '/tmp';

interface AwsCdkExports {
	synthesize(): string | Promise<string>;
	listStacks(): string | Promise<string>;
	init(): string | Promise<string>;
	version(): string | Promise<string>;
	help(): string | Promise<string>;
	bootstrap(): string | Promise<string>;
	deploy(): string | Promise<string>;
	diff(): string | Promise<string>;
	destroy(): string | Promise<string>;
	readonly _util: {
		isComponentError(value: unknown): value is Error & { readonly payload: unknown };
	};
}

/** The shape of `init()`'s JSON result: a project template for the host to materialize, not a status message. */
interface AwsCdkInitResult {
	projectName: string;
	files: Record<string, string>;
}

/**
 * Ergonomic shorthands for the real CDK CLI's verbs that don't fall out of
 * plain camelCase-to-kebab-case conversion of the component's export names
 * (e.g. `synthesize` stays `synthesize`, not `synth`). This table only adds
 * aliases on top of automatic discovery below - it never gates what's
 * callable, so newly exported subcommands (e.g. `deploy`/`diff`/`destroy`/
 * `bootstrap`) become available with no code changes here. Those in
 * particular need real AWS network access this host doesn't wire up yet, so
 * they'll simply fail at call time with whatever error the component/host
 * throws - that's expected, not a bug.
 */
const ALIASES: Record<string, string> = {
	synth: 'synthesize',
	ls: 'listStacks',
	list: 'listStacks',
	'--version': 'version',
	'--help': 'help',
	'-h': 'help',
	'': 'help'
};

const EMULATOR_COMMANDS = new Set(['bootstrap', 'deploy', 'diff', 'destroy']);

function emulatorEnvironment(emulatorEndpoint: string): Record<string, string> {
	return {
		AWS_ENDPOINT_URL: emulatorEndpoint,
		AWS_REGION: 'us-east-1',
		AWS_ACCESS_KEY_ID: 'test',
		AWS_SECRET_ACCESS_KEY: 'test'
	};
}

function toKebabCase(exportName: string): string {
	return exportName.replace(/([A-Z])/g, '-$1').toLowerCase();
}

/** Resolves a typed CLI subcommand to one of the component's own exported function names, via automatic discovery plus `ALIASES`. */
function resolveExportName(exports: AwsCdkExports, subcommand: string): Exclude<keyof AwsCdkExports, '_util'> | undefined {
	const candidates = exports as unknown as Record<string, unknown>;
	const alias = ALIASES[subcommand];
	if (alias !== undefined && typeof candidates[alias] === 'function') {
		return alias as Exclude<keyof AwsCdkExports, '_util'>;
	}
	for (const key of Object.keys(candidates)) {
		if (key === '_util' || typeof candidates[key] !== 'function') {
			continue;
		}
		if (toKebabCase(key) === subcommand) {
			return key as Exclude<keyof AwsCdkExports, '_util'>;
		}
	}
	return undefined;
}

/**
 * Runs the AWS CDK CLI as a wasip2 component through
 * `@vscode/wasm-wasi/v2`'s generic Preview 2 runner.
 *
 * Unlike the Webshell's coreutils (a busybox-style `wasi:cli/run` world),
 * this component exposes one export per CLI subcommand, taking no
 * arguments - configuration (cwd, stdio) flows through the host-built
 * import scope instead of `argv`. `resolveExportName` discovers which
 * subcommands exist by inspecting the live `exports` object at call time,
 * rather than a hand-maintained table.
 */
export class AwsCdkTool {

	private readonly context: ExtensionContext;
	private readonly emulator: AwsEmulatorApi;
	private component: Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCdkExports>> | undefined;

	constructor(context: ExtensionContext, emulator: AwsEmulatorApi) {
		this.context = context;
		this.emulator = emulator;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('cdk', async (_command, args, _cwd, stdio) => {
			return this.execute(args, stdio);
		});
	}

	private async getComponent(): Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCdkExports>> {
		if (this.component === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'aws-cdk-wasip2', 'aws-cdk.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, built on demand - see
			// bin/build-aws-cdk-wasip2.sh) to exist just to typecheck this file.
			this.component = import(`${uri.toString()}`);
		}
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		// This playground extension only ever runs under @vscode/test-web
		// (no desktop target), so there's no need for webshell's RAL
		// abstraction here - streaming compile from a fetch is always right.
		// A `.gz`-suffixed name is jco's own signal that it compressed this
		// particular core module (`core_compression_cutoff` in
		// bin/build-aws-cdk-wasip2.sh) - `CoreModuleLoader`'s signature never
		// changes, so a build that never crosses the cutoff never sees one.
		return async (name: string) => {
			const url = Uri.joinPath(extensionUri, 'wasm', 'aws-cdk-wasip2', name).toString();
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

	private async execute(args: string[], stdio: Stdio): Promise<number> {
		const subcommand = args[0] ?? '';
		const wasm2 = await Wasm2.load();

		// The CDK CLI needs scratch space at /tmp (e.g. for `cdk.out`)
		// independent of the user's workspace. Backed by memory and
		// discarded after this call - nothing under it needs to persist.
		const preopens: Record<string, unknown> = {
			[TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
		};
		const workspaceFolder = workspace.workspaceFolders?.[0];
		if (workspaceFolder !== undefined) {
			preopens[WORKSPACE_MOUNT_POINT] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceFolder.uri));
		}

		const component = await this.getComponent();
		const exportKey = subcommand === 'ls' ? 'listStacks' : (ALIASES[subcommand] ?? subcommand);
		const usesEmulator = EMULATOR_COMMANDS.has(exportKey);
		if (usesEmulator) {
			await this.emulator.loadEmulator();
		}
		return wasm2.preview3.runPreview2Component(
			component,
			this.getCoreModuleLoader(),
			async () => wasm2.preview3.createPreview2ImportScope({
				cli: {
					arguments: args,
					environment: usesEmulator ? emulatorEnvironment(this.emulator.EMULATOR_ENDPOINT) : {},
					initialCwd: WORKSPACE_MOUNT_POINT,
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				},
				filesystem: {
					adapter: await wasm2.preview3.createFilesystemAdapter(),
					preopens
				}
			}),
			async (exports) => {
				const exportName = resolveExportName(exports, subcommand);
				if (exportName === undefined) {
					writeTo(stdio, 'err')(new TextEncoder().encode(`cdk: unknown command '${subcommand}'. Run "cdk help" for the list of commands.\n`));
					return 1;
				}
				try {
					const result = await exports[exportName]();
					if (exportName === 'init') {
						if (workspaceFolder === undefined) {
							writeTo(stdio, 'err')(new TextEncoder().encode('cdk: init needs an open workspace folder to write into\n'));
							return 1;
						}
						await this.writeInitResult(JSON.parse(result) as AwsCdkInitResult, workspaceFolder.uri, stdio);
						return 0;
					}
					if (result !== '') {
						writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
					}
					return 0;
				} catch (error) {
					const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
					writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
					return 1;
				}
			}
		);
	}

	/** `init()` returns a project template as JSON rather than writing through WASI; the host materializes it. */
	private async writeInitResult(result: AwsCdkInitResult, root: Uri, stdio: Stdio): Promise<void> {
		const out = writeTo(stdio, 'out');
		for (const [relativePath, content] of Object.entries(result.files)) {
			const uri = Uri.joinPath(root, ...relativePath.split('/'));
			await workspace.fs.createDirectory(Uri.joinPath(uri, '..'));
			await workspace.fs.writeFile(uri, new TextEncoder().encode(content));
			out(new TextEncoder().encode(`${relativePath}\n`));
		}
		out(new TextEncoder().encode(`Applying project template "${result.projectName}"\n`));
	}
}
