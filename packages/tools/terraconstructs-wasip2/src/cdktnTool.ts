import { ExtensionContext, Uri, workspace } from 'vscode';

import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview2ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

const SYNTH_FILE_NAME = 'cdktn.tf.json';
const TMP_MOUNT_POINT = '/tmp';

/**
 * Every `tofu plan`/`apply`/`destroy` call passes this - the in-process
 * `aws` provider (opentofu/internal/command/aws_provider.go) runs inside
 * the SAME wasm component instance as `tofu` itself, and the component
 * model doesn't support reentrant calls into one instance. `tofu`'s own
 * dependency-graph walker normally fans independent resources out to
 * concurrent `ApplyResourceChange` calls (confirmed directly: a real app
 * with many leaf resources - e.g. a dozen independent `aws_lambda_
 * permission`/`aws_iam_role_policy_attachment` resources all ready to
 * destroy at once - traps with "cannot enter component instance" or a
 * raw `unreachable` without this flag). Forcing fully serial execution
 * avoids the concurrent re-entry entirely; the fixed demo stack's own
 * handful of resources never had enough graph-level parallelism to
 * trigger this, which is why it went unnoticed until a real multi-resource
 * app was wired up.
 */
const TOFU_SERIAL_FLAG = '-parallelism=1';
/** Matches real `cdktf`/`cdktn`'s own output layout (confirmed against a real `cdktn synth` run in `cdktn-workshop`) - `tofu` then runs from inside the one stack's own directory, same as the real CLI's `cdktf deploy` does per-stack. */
const OUT_DIR = 'cdktf.out';
const STACKS_DIR = 'stacks';

/**
 * Mount point for the real workspace directory when synthesizing a real
 * app (see `synthesizeRealApp`) - distinct from `TMP_MOUNT_POINT`, which
 * stays in-memory and scratch for every path, dynamic or fixed.
 */
const WORKSPACE_MOUNT_POINT = '/workspace';

/** The bare module names a real app's own bundle is allowed to `require()` without esbuild inlining them - see `synthesize-app.mjs`'s `CORE_MODULES`/`VENDORED_ENTRIES`, which is what actually resolves each one at runtime. Extend both lists together if a workshop app needs another construct library. */
const APP_EXTERNALS = ['cdktn', 'constructs', 'terraconstructs/lib/aws', 'terraconstructs/lib/aws/compute', 'terraconstructs/lib/aws/storage', '@tcons/cdk-dynamo-table-viewer'];

/** Scratch esbuild output, written next to the app's own source and deleted again once read - never meant to be a visible build artifact. */
const BUNDLE_FILE_NAME = '.cdktn-bundle.cjs';

/** The real `cdktf`/`cdktn` CLI's own synthesized filename (confirmed against a real `cdktn synth` run) - distinct from `SYNTH_FILE_NAME`, which is specific to the fixed demo stack's own `synth.mjs`. */
const REAL_SYNTH_FILE_NAME = 'cdk.tf.json';

/**
 * Ergonomic shorthands, same role as `awsCdkTool.ts`'s own `ALIASES`: only
 * add names on top of automatic discovery below, never gate what's
 * callable. `synth`/`deploy`/`diff`/`destroy` are handled before this
 * table is even consulted - see the class doc for why.
 */
const ALIASES: Record<string, string> = {
	ls: 'listStacks',
	list: 'listStacks',
	'--version': 'version'
};

/** `help` is handled locally (see `HELP_TEXT`), not via the component's own `help()` export - see the class doc. */
const HELP_ALIASES = new Set(['help', '--help', '-h', '']);

const HELP_TEXT = [
	'cdktn - TerraConstructs playground tool',
	'',
	'Synthesizes a fixed demo stack (one AwsStack with one storage.Bucket)',
	'and, for deploy/diff/destroy, runs it through the real `tofu` component',
	'instead of the TerraConstructs component\'s own built-in SigV4 shortcut.',
	'',
	`  synth         Write the synthesized OpenTofu/Terraform JSON to ${OUT_DIR}/${STACKS_DIR}/<stack>/${SYNTH_FILE_NAME}`,
	'  deploy        synth, then `tofu init` + `tofu apply -auto-approve`',
	'  diff          synth, then `tofu init` + `tofu plan`',
	'  destroy       `tofu init` + `tofu destroy -auto-approve`',
	'  list-stacks   Print the fixed stack\'s id (alias: ls, list)',
	'  version       Print the TerraConstructs component\'s package version',
	'  help          This text'
].join('\n');

/** The shape shared by `opentofu-wasip3`/`typescript-wasip1`/`esbuild-wasip1`'s exported cross-extension API - this tool only ever calls `run()`, so it doesn't need those packages' own types, just this duck-typed contract. */
interface RunnableTool {
	run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number>;
}

interface CdktnExports {
	synthesize(): string | Promise<string>;
	/** Runs a real app's own compiled+bundled entry point (see `synthesizeRealApp`) - unlike `synthesize()`, this writes the real app's own `cdktf.out/stacks/<id>/cdk.tf.json` itself, as a side effect of calling `app.synth()` inside the component's `wasi:filesystem` mount; the string it returns is just a status message. */
	synthesizeApp(bundle: string): string | Promise<string>;
	listStacks(): string | Promise<string>;
	version(): string | Promise<string>;
	readonly _util: {
		isComponentError(value: unknown): value is Error & { readonly payload: unknown };
	};
}

/**
 * The fixed demo stack hardcodes an `HttpBackend` pointing at
 * `localhost:3000` (terraconstructs-base's own `src/synth.mjs` - unrelated
 * to this playground's own use of that same port number, just a
 * coincidence). `tofu init` fails outright against it: "no backend type
 * named 'http'" - this wasip3 build only registers `local`/`inmem` (see
 * `opentofu/agents/wasip3-subcommands.md`), and there's no real HTTP
 * backend server listening at that address to talk to either way.
 * Dropping the block makes `tofu` fall back to its default local backend,
 * same as a `.tf` file with no `backend` block at all.
 *
 * Separately, `@cdktn/provider-aws`'s generated `required_providers` entry
 * declares the real `hashicorp/aws` provider, which `tofu init` then tries
 * to download from `registry.opentofu.org` - there's no network path to a
 * real registry here, and no WASI process-spawning to run a downloaded
 * provider plugin even if there were (see `tofuTool.ts`'s class doc). This
 * component's fixed demo stack is only ever meant to run against the
 * `tofu` build's own in-process builtin `aws` provider
 * (`terraform.io/builtin/aws` - see `opentofu/internal/command/
 * aws_provider.go`), so every `required_providers` entry gets its
 * `source` rewritten to that address (version constraints dropped - a
 * builtin provider has no published versions to match against) rather
 * than hardcoding just the one `aws` name, in case a future revision of
 * the demo stack adds another provider.
 */
function adjustForWasiTofu(json: string): string {
	const parsed = JSON.parse(json) as {
		terraform?: {
			backend?: unknown;
			required_providers?: Record<string, { source?: string; version?: string }>;
		};
	};
	if (parsed.terraform?.backend !== undefined) {
		delete parsed.terraform.backend;
	}
	for (const [name, provider] of Object.entries(parsed.terraform?.required_providers ?? {})) {
		provider.source = `terraform.io/builtin/${name}`;
		delete provider.version;
	}
	return JSON.stringify(parsed, undefined, 2);
}

function toKebabCase(exportName: string): string {
	return exportName.replace(/([A-Z])/g, '-$1').toLowerCase();
}

/** Zero-argument exports only - what a plain `cdktn <subcommand>` can resolve to. `synthesizeApp` takes a bundle argument and is only ever called directly by `runSynthesizeApp`, never through this table. */
type ZeroArgExportName = Exclude<keyof CdktnExports, '_util' | 'synthesizeApp'>;

/** Resolves a typed subcommand to one of the component's own exported function names, via automatic discovery plus `ALIASES`. */
function resolveExportName(exports: CdktnExports, subcommand: string): ZeroArgExportName | undefined {
	const candidates = exports as unknown as Record<string, unknown>;
	const alias = ALIASES[subcommand];
	if (alias !== undefined && typeof candidates[alias] === 'function') {
		return alias as ZeroArgExportName;
	}
	for (const key of Object.keys(candidates)) {
		if (key === '_util' || key === 'synthesizeApp' || typeof candidates[key] !== 'function') {
			continue;
		}
		if (toKebabCase(key) === subcommand) {
			return key as ZeroArgExportName;
		}
	}
	return undefined;
}

/**
 * Runs TerraConstructs's fixed demo stack (one `AwsStack` with one
 * `storage.Bucket` - see `terraconstructs-base/tools/wasi/src/synth.mjs`),
 * compiled as a wasip2 component via componentize-js (bin/build-
 * terraconstructs-preview2.sh transpiles the already-built
 * `dist/terraconstructs.wasm`). Same host as the aws-cli/cdk components
 * (plain WASI 0.2.12 throughout, no custom imports) - `runPreview2Component`/
 * `createPreview2ImportScope`.
 *
 * The component also exports its own `deploy`/`diff`/`destroy`, each
 * reimplementing what the real `tofu` lifecycle would do - `deploy`/
 * `destroy` as hand-signed S3 REST calls (see that project's README,
 * "Deploying without `terraform apply`"), `diff` as a check against a
 * one-file local-backend state (`src/state.mjs`) - a stand-in for when
 * there's no real `tofu`/`terraform` to call, which isn't true here
 * anymore. So this tool never calls those three exports: `deploy`/`diff`/
 * `destroy` all call `synthesize()` (or, for `destroy`, just read what's
 * already there) and drive the real `tofu` component (`tofuTool.ts`, from
 * the previous playground step) instead - `tofu init` + `apply`/`plan`/
 * `destroy` - so this actually exercises OpenTofu's own plan/apply graph,
 * not a hand-ported subset of it. Calling the component's own versions
 * here would also leave its local-backend state file out of sync with
 * what `tofu` actually deployed, since the two don't share any state.
 *
 * `tofu.run()` already loads the emulator and sets AWS credentials/
 * endpoint itself for whichever of its own subcommands need it (`apply`/
 * `plan`/`destroy` do, `init` doesn't - see tofuTool.ts's
 * `EMULATOR_COMMANDS`), so nothing here needs to duplicate that. None of
 * `synth`/`list-stacks`/`version`/`help` touch the network at all.
 */
export class CdktnTool {

	private readonly context: ExtensionContext;
	private readonly tofu: RunnableTool;
	private readonly tsc: RunnableTool;
	private readonly esbuild: RunnableTool;
	private component: Promise<Preview2ComponentFactory<Record<string, unknown>, CdktnExports>> | undefined;

	constructor(context: ExtensionContext, tofu: RunnableTool, tsc: RunnableTool, esbuild: RunnableTool) {
		this.context = context;
		this.tofu = tofu;
		this.tsc = tsc;
		this.esbuild = esbuild;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('cdktn', async (_command, args, cwd, stdio, rootFileSystem) => {
			return this.execute(args, cwd, stdio, rootFileSystem);
		});
	}

	private async getComponent(): Promise<Preview2ComponentFactory<Record<string, unknown>, CdktnExports>> {
		if (this.component === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'terraconstructs-preview2', 'terraconstructs.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, vendored on demand - see
			// bin/build-terraconstructs-preview2.sh) to exist just to
			// typecheck this file.
			this.component = import(`${uri.toString()}`);
		}
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		return (name: string) => WebAssembly.compileStreaming(fetch(Uri.joinPath(extensionUri, 'wasm', 'terraconstructs-preview2', name).toString()));
	}

	/**
	 * `/tmp` scratch space, backed by memory and discarded after each call -
	 * unlike the README's claim that `synthesize()` needs no real file I/O
	 * at runtime, every export actually touches `/tmp` now (confirmed by
	 * running `list-stacks` without it: `ENOENT: no WASI preopen contains
	 * '/tmp'`), likely cdktn's own asset-staging path. `deploy`/`diff`/
	 * `destroy`'s own one-file local-backend state (`src/state.mjs`) would
	 * also live here, but this tool never calls those exports - see the
	 * class doc.
	 */
	private async createFilesystem(wasm2: Awaited<ReturnType<typeof Wasm2.load>>, workspaceUri?: Uri) {
		const preopens: Record<string, Awaited<ReturnType<typeof wasm2.preview3.loadDirectoryCapability>>> = {
			[TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
		};
		if (workspaceUri !== undefined) {
			// Real `wasi:filesystem` access to the mounted workspace, not an
			// in-memory copy - `synthesizeApp`'s real `app.synth()` call needs
			// to write the real `cdktf.out/stacks/<id>/cdk.tf.json` the host
			// reads back afterward, and to read the app's own compiled+bundled
			// source plus any asset files (e.g. the workshop's `lambda/` dir)
			// relative to it.
			preopens[WORKSPACE_MOUNT_POINT] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceUri));
		}
		return { adapter: await wasm2.preview3.createFilesystemAdapter(), preopens };
	}

	private async execute(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const subcommand = args[0] ?? '';

		if (HELP_ALIASES.has(subcommand)) {
			writeTo(stdio, 'out')(new TextEncoder().encode(`${HELP_TEXT}\n`));
			return 0;
		}
		if (subcommand === 'synth' || subcommand === 'deploy' || subcommand === 'diff' || subcommand === 'destroy') {
			const cwdUri = await rootFileSystem.toVSCode(cwd);
			if (cwdUri === undefined) {
				writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot resolve working directory '${cwd}'\n`));
				return 1;
			}
			const realApp = await this.readCdktfJson(cwdUri);
			if (realApp !== undefined) {
				return this.executeRealApp(realApp, subcommand, cwd, cwdUri, stdio, rootFileSystem);
			}

			const stackId = await this.getStackId(stdio);
			if (stackId === undefined) {
				return 1;
			}
			// cwd.replace(...): webshell cwds are never root ('/'), so this
			// never produces a double slash.
			const stackDir = `${cwd.replace(/\/$/, '')}/${OUT_DIR}/${STACKS_DIR}/${stackId}`;
			const stackDirUri = await rootFileSystem.toVSCode(stackDir);
			if (stackDirUri === undefined) {
				writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot resolve working directory '${stackDir}'\n`));
				return 1;
			}
			await workspace.fs.createDirectory(stackDirUri);

			if (subcommand === 'synth') {
				return this.synthesizeToFile(stackDirUri, stackId, stdio);
			}
			if (subcommand === 'deploy' || subcommand === 'diff') {
				const synthCode = await this.synthesizeToFile(stackDirUri, stackId, stdio);
				if (synthCode !== 0) {
					return synthCode;
				}
				const initCode = await this.tofu.run(['init'], stackDir, stdio, rootFileSystem);
				if (initCode !== 0) {
					return initCode;
				}
				return this.tofu.run(subcommand === 'deploy' ? ['apply', '-auto-approve', TOFU_SERIAL_FLAG] : ['plan', TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
			}
			// destroy
			const initCode = await this.tofu.run(['init'], stackDir, stdio, rootFileSystem);
			if (initCode !== 0) {
				return initCode;
			}
			return this.tofu.run(['destroy', '-auto-approve', TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
		}

		return this.callExport(subcommand, stdio);
	}

	/**
	 * A real app (anything with its own `cdktf.json`, like `cdktn-workshop` -
	 * as opposed to the component's fixed demo stack) names its entry point
	 * via the `app` field, conventionally `npx ts-node --prefer-ts-exts
	 * bin/<name>.ts` - only the `.ts`/`.tsx` path itself matters here, since
	 * this tool compiles and bundles it itself (see `synthesizeRealAppToDisk`)
	 * rather than running the app command as written (no `ts-node`/real
	 * `node` process-spawning available in this sandbox).
	 */
	private async readCdktfJson(cwdUri: Uri): Promise<{ entry: string } | undefined> {
		let config: { app?: string };
		try {
			const bytes = await workspace.fs.readFile(Uri.joinPath(cwdUri, 'cdktf.json'));
			config = JSON.parse(new TextDecoder().decode(bytes)) as { app?: string };
		} catch {
			return undefined;
		}
		const match = /(\S+\.tsx?)\b/.exec(config.app ?? '');
		return match === null ? undefined : { entry: match[1] };
	}

	/**
	 * `synth`/`deploy`/`diff`/`destroy` for a real app, driving `tsc`→
	 * `esbuild`→the component's `synthesizeApp` export instead of the fixed
	 * demo stack's own `synthesize()` - see the class doc for why `deploy`/
	 * `diff`/`destroy` still hand off to the real `tofu` component rather
	 * than anything the app or this component could do itself.
	 *
	 * Only a single stack is supported - `cdktf.out/manifest.json`'s own
	 * `stacks` map could list more than one for a real multi-stack app, but
	 * `readManifestStackId` rejects that rather than guessing which one the
	 * caller meant.
	 */
	private async executeRealApp(app: { entry: string }, subcommand: string, cwd: string, cwdUri: Uri, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		if (subcommand !== 'destroy') {
			const synthCode = await this.synthesizeRealAppToDisk(app, cwd, cwdUri, stdio, rootFileSystem);
			if (synthCode !== 0) {
				return synthCode;
			}
			if (subcommand === 'synth') {
				return 0;
			}
		}

		const stackId = await this.readManifestStackId(cwdUri, stdio);
		if (stackId === undefined) {
			return 1;
		}
		// cwd.replace(...): webshell cwds are never root ('/'), so this never
		// produces a double slash.
		const stackDir = `${cwd.replace(/\/$/, '')}/${OUT_DIR}/${STACKS_DIR}/${stackId}`;
		if (subcommand !== 'destroy') {
			await this.adjustStackFileOnDisk(cwdUri, stackId, stdio);
		}
		const initCode = await this.tofu.run(['init'], stackDir, stdio, rootFileSystem);
		if (initCode !== 0) {
			return initCode;
		}
		if (subcommand === 'deploy') {
			return this.tofu.run(['apply', '-auto-approve', TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
		}
		if (subcommand === 'diff') {
			return this.tofu.run(['plan', TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
		}
		return this.tofu.run(['destroy', '-auto-approve', TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
	}

	/**
	 * Compiles the app's TypeScript sources with the real `tsc` component
	 * (bare invocation - picks up the app's own `tsconfig.json`, same as a
	 * real local `tsc` would), bundles the resulting JS entry point with
	 * `esbuild` (marking `APP_EXTERNALS` external so the component's own
	 * statically-linked/vendored copies resolve them instead), then hands
	 * the bundle source to the component's `synthesizeApp` export, which
	 * runs the app's own `app.synth()` for real inside the component's
	 * `wasi:filesystem` mount of this same workspace.
	 */
	private async synthesizeRealAppToDisk(app: { entry: string }, cwd: string, cwdUri: Uri, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const tscCode = await this.tsc.run([], cwd, stdio, rootFileSystem);
		if (tscCode !== 0) {
			return tscCode;
		}

		const entryJs = app.entry.replace(/\.tsx?$/, '.js');
		const bundleUri = Uri.joinPath(cwdUri, BUNDLE_FILE_NAME);
		const esbuildCode = await this.esbuild.run(
			[entryJs, '--bundle', `--outfile=${BUNDLE_FILE_NAME}`, '--platform=node', '--format=cjs', ...APP_EXTERNALS.map((name) => `--external:${name}`)],
			cwd,
			stdio,
			rootFileSystem
		);
		if (esbuildCode !== 0) {
			return esbuildCode;
		}

		let bundleSource: string;
		try {
			bundleSource = new TextDecoder().decode(await workspace.fs.readFile(bundleUri));
		} finally {
			await workspace.fs.delete(bundleUri);
		}

		return this.runSynthesizeApp(bundleSource, cwdUri, stdio);
	}

	/** Calls the component's `synthesizeApp` export with the real workspace mounted at `/workspace` - see `createFilesystem`. */
	private async runSynthesizeApp(bundleSource: string, cwdUri: Uri, stdio: Stdio): Promise<number> {
		return this.runComponent(stdio, async (exports) => {
			try {
				const result = await exports.synthesizeApp(bundleSource);
				writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
				return 0;
			} catch (error) {
				const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
				writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
				return 1;
			}
		}, cwdUri);
	}

	/** The real app's own `cdktf.out/manifest.json`, written by its own `app.synth()` call - not this component's fixed-stack `listStacks()` export, which only ever knows about the fixed demo stack. */
	private async readManifestStackId(cwdUri: Uri, stdio: Stdio): Promise<string | undefined> {
		let manifest: { stacks?: Record<string, unknown> };
		try {
			const bytes = await workspace.fs.readFile(Uri.joinPath(cwdUri, OUT_DIR, 'manifest.json'));
			manifest = JSON.parse(new TextDecoder().decode(bytes)) as { stacks?: Record<string, unknown> };
		} catch (error) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot read ${OUT_DIR}/manifest.json: ${String(error)}\n`));
			return undefined;
		}
		const ids = Object.keys(manifest.stacks ?? {});
		if (ids.length === 0) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: ${OUT_DIR}/manifest.json has no stacks\n`));
			return undefined;
		}
		if (ids.length > 1) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: found multiple stacks (${ids.join(', ')}) - this playground tool only supports a single stack\n`));
			return undefined;
		}
		return ids[0];
	}

	/** Same adjustment the fixed demo stack needs (see `adjustForWasiTofu`), applied in place to the real app's own synthesized file on disk. */
	private async adjustStackFileOnDisk(cwdUri: Uri, stackId: string, stdio: Stdio): Promise<void> {
		const fileUri = Uri.joinPath(cwdUri, OUT_DIR, STACKS_DIR, stackId, REAL_SYNTH_FILE_NAME);
		const json = new TextDecoder().decode(await workspace.fs.readFile(fileUri));
		await workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
		writeTo(stdio, 'out')(new TextEncoder().encode(`Adjusted ${OUT_DIR}/${STACKS_DIR}/${stackId}/${REAL_SYNTH_FILE_NAME} for the WASI tofu build\n`));
	}

	/**
	 * Instantiates the component once for one call into it - shared by every
	 * method below. `workspaceUri`, when passed, also mounts the real
	 * workspace at `/workspace` (see `createFilesystem`) and sets
	 * `wasi:cli/environment`'s `initial-cwd` to match - only `synthesizeApp`
	 * needs either: the app's own code calls `node:path`'s `resolve()` on
	 * relative asset paths (e.g. `Code.fromAsset('lambda')`), which reads
	 * `initial-cwd` directly and is otherwise unrelated to (and unaffected
	 * by) `synthesize-app.mjs`'s own `process.mjs`-shimmed `cwd()`/`chdir()`
	 * that `fs.mjs` uses for its own relative-path resolution - two separate
	 * cwd concepts that both need to agree with where the app "runs from".
	 */
	private async runComponent<T>(stdio: Stdio, use: (exports: CdktnExports) => Promise<T>, workspaceUri?: Uri): Promise<T> {
		const component = await this.getComponent();
		const wasm2 = await Wasm2.load();
		return wasm2.preview3.runPreview2Component(
			component,
			this.getCoreModuleLoader(),
			async () => wasm2.preview3.createPreview2ImportScope({
				cli: {
					arguments: [],
					environment: {},
					initialCwd: workspaceUri !== undefined ? WORKSPACE_MOUNT_POINT : '/',
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				},
				filesystem: await this.createFilesystem(wasm2, workspaceUri)
			}),
			use
		);
	}

	/** `list-stacks`/`version` (and their aliases) - plain reads from the component, no `tofu` involved. */
	private async callExport(subcommand: string, stdio: Stdio): Promise<number> {
		return this.runComponent(stdio, async (exports) => {
			const exportName = resolveExportName(exports, subcommand);
			if (exportName === undefined) {
				writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: unknown command '${subcommand}'. Run "cdktn help" for the list of commands.\n`));
				return 1;
			}
			try {
				const result = await exports[exportName]();
				writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
				return 0;
			} catch (error) {
				const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
				writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
				return 1;
			}
		});
	}

	/** The fixed demo stack's id, used to name its `cdktf.out/stacks/<id>` directory the same way real `cdktf`/`cdktn` would. */
	private async getStackId(stdio: Stdio): Promise<string | undefined> {
		return this.runComponent<string | undefined>(stdio, async (exports) => {
			try {
				return await exports.listStacks();
			} catch (error) {
				const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
				writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
				return undefined;
			}
		});
	}

	private async synthesizeToFile(stackDirUri: Uri, stackId: string, stdio: Stdio): Promise<number> {
		return this.runComponent(stdio, async (exports) => {
			let json: string;
			try {
				json = await exports.synthesize();
			} catch (error) {
				const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
				writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
				return 1;
			}
			const fileUri = Uri.joinPath(stackDirUri, SYNTH_FILE_NAME);
			await workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
			writeTo(stdio, 'out')(new TextEncoder().encode(`Wrote ${OUT_DIR}/${STACKS_DIR}/${stackId}/${SYNTH_FILE_NAME}\n`));
			return 0;
		});
	}
}
