import { ExtensionContext, FileType, Uri, workspace } from 'vscode';

import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview2ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

const OUT_DIR = 'cdktf.out';
/** The real `cdktf`/`cdktn` CLI's own synthesized filename (confirmed against a real `cdktn synth` run). */
const REAL_SYNTH_FILE_NAME = 'cdk.tf.json';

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
 * avoids the concurrent re-entry entirely.
 */
const TOFU_SERIAL_FLAG = '-parallelism=1';

/** Mount point for the real workspace directory - `cdktn`'s own `App` constructor, asset staging, and `app.synth()` all need real `wasi:filesystem` access to it, not an in-memory copy. */
const WORKSPACE_MOUNT_POINT = '/workspace';

/** Scratch space for `cdktn`'s own asset-staging bundling output (`AssetStaging`'s `mkdtempSync('/tmp/cdktn-bundling-...')`) - in-memory and discarded after each call, distinct from the real workspace mount. */
const TMP_MOUNT_POINT = '/tmp';

/**
 * `Code.fromAsset('lambda')` zips this directory's own contents exactly
 * as they sit on disk at synth time - there's no bundling step of its
 * own, unlike `terraconstructs`'s Docker/local-esbuild-based
 * `NodejsFunction` (needs a real Docker daemon or a real local `esbuild`
 * install, neither available in this sandbox). A TypeScript handler
 * dropped in here needs *some* real transpile to plain `.js` before that
 * zip happens, or the deployed Lambda would try to `require()` a `.ts`
 * file directly. The real `tsc` component already compiles everything
 * else in the app (see `compileApp`) - this directory is excluded from
 * that project on purpose (see the app's own `tsconfig.json`) so the
 * real `esbuild` component can transpile it instead: `esbuild`'s
 * per-file, no-bundle output passes through `require("@aws-sdk/...")`
 * calls untouched, matching how a real Lambda execution environment
 * provides the AWS SDK itself rather than expecting it in the deployed
 * zip - `tsc`'s own project-wide compile would work too, but would
 * require either dragging this directory into (and so type-checking it
 * against) the app's own `tsconfig.json`, or giving it one of its own.
 */
const LAMBDA_ASSET_DIR = 'lambda';

/**
 * `@cdktn/provider-*` packages generate one `lib/index.js` barrel that
 * `require()`s every one of its (often thousands of) resource submodules
 * just to re-export each as a namespace - cheap in real Node, where
 * `require()` is genuinely lazy, but the CDKTN component's own
 * `require()` isn't free either, even loaded one real file at a time
 * (cdk-terrain's own `src/synthesize.mjs`): the sheer number of resource
 * classes a full barrel loads is itself enough to OOM StarlingMonkey
 * (confirmed directly against `@cdktn/provider-aws`), independent of
 * whether a host bundles the app first.
 *
 * Every such package's own generator (`cdktn get`) already ships the fix
 * for this as `lib/lazy-index.js` - a getter-per-name barrel, confirmed
 * directly (across `@cdktn/provider-aws` 24.9.0 through 26.1.0) to
 * export exactly the same names as `lib/index.js` itself. Swapping it in
 * for `lib/index.js` is simpler and more robust than this tool
 * reconstructing an equivalent barrel itself by parsing `index.js`'s own
 * source: that approach broke once already (one export's `require()`
 * call isn't wrapped in `__importStar(...)` the way the rest are, in
 * some versions - see git history), and could again, since nothing pins
 * `index.js`'s exact generated shape across versions. `lazy-index.js` is
 * the provider generator's own output, so it can't drift from whatever
 * `index.js` itself needs.
 *
 * Applies to every package directly under the `@cdktn` scope whose name
 * starts with `provider-` (see `applyNodeModulesPatches`), not a fixed
 * list, so adding a new provider package needs no change to this file.
 */
const LAZY_BARREL_SCOPE = '@cdktn';
const LAZY_BARREL_PACKAGE_PREFIX = 'provider-';

/**
 * Patches already applied to the app's own `node_modules`, in place, are
 * idempotent only because of this: each patch function below writes its
 * own marker as the first line of what it writes, and skips a file that
 * already starts with it rather than re-patching. A fresh `npm install`
 * restoring the real, unpatched file (no marker) is exactly when this is
 * meant to patch it again.
 */
const LAZY_BARREL_MARKER = '// cdktn-wasip2: lazy barrel (see applyNodeModulesPatches in cdktnTool.ts)';
const CHANGE_CASE_PATCH_MARKER = '// cdktn-wasip2: ASCII-only CJS replacement (see CHANGE_CASE_DEPENDENCY_PATHS in cdktnTool.ts)';

/**
 * `change-case` v5 is ESM-only - real Node transparently `require()`s it
 * anyway (Node 22+'s own `require(esm)` support), which is why a real
 * `cdktn synth` run never notices, but the CDKTN component's own
 * CommonJS-only loader (cdk-terrain's `src/synthesize.mjs`) has no such
 * interop and throws on it directly. Its real `snakeCase` also uses
 * Unicode property escapes (`\p{Ll}`/`\p{Lu}`) that component's embedded
 * SpiderMonkey build rejects outright ("invalid class property name in
 * regular expression") - the same restriction cdk-terrain's own
 * `src/shims/change-case.mjs` exists to work around for its
 * statically-linked code. `cdktn`'s own `toTerraformIdentifier` only
 * ever feeds this ASCII camelCase/PascalCase property names from
 * generated provider bindings, so a plain ASCII word splitter, as a
 * plain CJS file written in place of the real one, is equivalent here.
 *
 * Every entry in `CHANGE_CASE_DEPENDENCY_PATHS` is a path *through*
 * `node_modules` (outermost package first, `change-case` itself last) to
 * the nested copy a real app's own dependency - not the app itself -
 * pulls in; `terraconstructs`'s own `lib/aws/util.js` is the only
 * confirmed case so far. Extend this by running `cdktn synth`, seeing
 * which package's own `require("change-case")` fails, and adding its
 * nested path here.
 */
const CHANGE_CASE_DEPENDENCY_PATHS: ReadonlyArray<string> = ['terraconstructs/node_modules/change-case'];

const CHANGE_CASE_CJS_REPLACEMENT = `${CHANGE_CASE_PATCH_MARKER}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function snakeCase(value) {
	return value
		.replace(/([a-z\\d])([A-Z])/g, "$1_$2")
		.replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
		.replace(/[^A-Za-z0-9]+/g, "_")
		.toLowerCase();
}
exports.snakeCase = snakeCase;
exports.default = { snakeCase };
`;

const ALIASES: Record<string, string> = {
	ls: 'list-stacks',
	list: 'list-stacks'
};

const SUBCOMMANDS = new Set(['synth', 'deploy', 'diff', 'destroy', 'list-stacks']);

const HELP_ALIASES = new Set(['help', '--help', '-h', '']);

const HELP_TEXT = [
	'cdktn - CDK Terrain playground tool',
	'',
	`  synth         Compile and synthesize to ${OUT_DIR}/stacks/<stack>/${REAL_SYNTH_FILE_NAME}`,
	'  deploy        synth, then `tofu init` + `tofu apply -auto-approve`',
	'  diff          synth, then `tofu init` + `tofu plan`',
	'  destroy       synth, then `tofu init` + `tofu destroy -auto-approve`',
	'  list-stacks   Print the synthesized stack ids (alias: ls, list)',
	'  version       Print the CDK Terrain component\'s package version',
	'  help          This text'
].join('\n');

/** The shape shared by `opentofu-wasip3`/`typescript-wasip1`'s exported cross-extension API - this tool only ever calls `run()`, so it doesn't need those packages' own types, just this duck-typed contract. */
interface RunnableTool {
	run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number>;
}

/**
 * The exports this tool actually calls. The world also exports `deploy`/
 * `diff`/`destroy`, each driving the imported `terraform-executor` (see
 * `createUnsupportedTerraformExecutor`) - this tool never calls those,
 * driving the real `tofu` component itself instead (see the class doc).
 */
interface CdktnExports {
	synthesize(): Promise<string>;
	listStacks(): Promise<string>;
	version(): Promise<string>;
	readonly _util: {
		isComponentError(value: unknown): value is Error & { readonly payload: unknown };
	};
}

/** The `local:cdktn/terraform-executor` WIT import's shape - a genuinely synchronous WIT function (confirmed against the transpiled `cdktn.js`: not in its own `--async-imports` list, so jco lowers it with no JSPI suspension at all), so a host implementation can never await anything. */
interface TerraformExecutor {
	init(cwd: string): string;
	plan(cwd: string): string;
	apply(cwd: string): string;
	destroy(cwd: string): string;
}

interface StackLocation {
	readonly stackId: string;
	readonly workingDirectory: string;
}

/**
 * Satisfies `local:cdktn/terraform-executor` for instantiation only - the
 * component's own `deploy`/`diff`/`destroy` call through it to run a real
 * `terraform`/`tofu` binary synchronously via `child_process`
 * (cdk-terrain's `terraform-executor-host.mjs`), which has no browser
 * equivalent: the only real executor available here is the `tofu` WASM
 * component, and running it needs `await`, which this import can never
 * do (see `TerraformExecutor`'s doc). So this tool never calls the
 * component's `deploy`/`diff`/`destroy` exports - it only ever calls
 * `synthesize`, then drives the real `tofu` component itself against the
 * synthesized stack's working directory (see `runLifecycle`), the same
 * way the previous, fixed-demo-stack version of this component's own
 * `deploy`/`diff`/`destroy` exports were bypassed. The functions below
 * exist purely so the component can instantiate; they are never reachable
 * through this tool's own call pattern.
 */
function createUnsupportedTerraformExecutor(): TerraformExecutor {
	const unsupported = (name: string) => (): string => {
		// A plain string throw, not `new Error(...)`: the generated binding
		// only lifts a thrown value's own `payload` property into the WIT
		// `result`'s `err` case, and re-throws (crashing the component) for
		// any other `Error` instance - see `getErrorPayload` in `cdktn.js`.
		throw `cdktn: terraform-executor.${name} is unreachable in this host - deploy/diff/destroy run against the real tofu component directly instead`;
	};
	return { init: unsupported('init'), plan: unsupported('plan'), apply: unsupported('apply'), destroy: unsupported('destroy') };
}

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

/**
 * Runs a real CDKTF app's own `synth`/`deploy`/`diff`/`destroy`/
 * `list-stacks`, driving the real `tofu`/`tsc`/`esbuild` components. The
 * CDKTN component (`bin/build-cdktn-wasip2.sh` transpiles the raw
 * `cdktn.wasm` from cdk-terrain's `tools/wasi`) has no fixed demo stack
 * and no bundle input: every export reads the app's own entry point and
 * its real `node_modules` directly off the same `/workspace` mount this
 * tool preopens for it (see `createFilesystem`), `require()`-ing one
 * real file at a time against the component's own statically-linked
 * `cdktn`/`constructs` - this tool's own job on the compile side is
 * running the real `tsc` component (so the entry point exists as `.js`
 * at all), the real `esbuild` component for any Lambda asset sources
 * (see `transpileLambdaAssets`'s own doc), and patching the handful of
 * real dependencies that need it (see `applyNodeModulesPatches`'s own
 * doc) before calling in.
 *
 * The component's own `deploy`/`diff`/`destroy` exports are never called -
 * see `createUnsupportedTerraformExecutor`'s doc for why. This tool only
 * calls `synthesize`/`listStacks`/`version`, then drives the real `tofu`
 * component itself for `init`/`apply`/`plan`/`destroy`, reading the
 * synthesized stack's working directory back from `cdktf.out/manifest.json`
 * the same way a real `cdktn-cli` run would.
 */
export class CdktnTool {

	private readonly context: ExtensionContext;
	private readonly tofu: RunnableTool;
	private readonly tsc: RunnableTool;
	private readonly esbuild: RunnableTool;
	private readonly terraformExecutor: TerraformExecutor = createUnsupportedTerraformExecutor();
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
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'cdktn-wasip2', 'cdktn.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, vendored on demand - see
			// bin/build-cdktn-wasip2.sh) to exist just to
			// typecheck this file.
			this.component = import(`${uri.toString()}`);
		}
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		// A `.gz`-suffixed name is jco's own signal that it compressed this
		// particular core module (`core_compression_cutoff` in
		// bin/build-cdktn-wasip2.sh) - `CoreModuleLoader`'s signature never
		// changes, so a build that never crosses the cutoff never sees one.
		return async (name: string) => {
			const url = Uri.joinPath(extensionUri, 'wasm', 'cdktn-wasip2', name).toString();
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

	private async createFilesystem(wasm2: Awaited<ReturnType<typeof Wasm2.load>>, workspaceUri: Uri) {
		return {
			adapter: await wasm2.preview3.createFilesystemAdapter(),
			preopens: {
				[TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle()),
				[WORKSPACE_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceUri))
			}
		};
	}

	/** Whether `cwdUri` is a CDKTF app root at all - cdk-terrain's own `synthesize()` reads `cdktf.json` itself to find the (already-`tsc`-compiled) entry point, so this tool only needs to know one exists before calling in, for a clear error instead of an opaque one from inside the component. */
	private async hasCdktfJson(cwdUri: Uri): Promise<boolean> {
		try {
			await workspace.fs.stat(Uri.joinPath(cwdUri, 'cdktf.json'));
			return true;
		} catch {
			return false;
		}
	}

	/** Reads `node_modules/<packagePath>/<relativeFile>` under the app's own root, or `undefined` if that package isn't one of this app's dependencies at all - `packagePath` may itself cross a nested `node_modules` (see `CHANGE_CASE_DEPENDENCY_PATHS`). */
	private async readPackageFile(cwdUri: Uri, packagePath: string, relativeFile: string): Promise<string | undefined> {
		try {
			const bytes = await workspace.fs.readFile(Uri.joinPath(cwdUri, 'node_modules', packagePath, relativeFile));
			return new TextDecoder().decode(bytes);
		} catch {
			return undefined;
		}
	}

	private async writePackageFile(cwdUri: Uri, packagePath: string, relativeFile: string, content: string): Promise<void> {
		await workspace.fs.writeFile(Uri.joinPath(cwdUri, 'node_modules', packagePath, relativeFile), new TextEncoder().encode(content));
	}

	/**
	 * Patches the handful of real dependencies known not to work as-is
	 * under the CDKTN component's own CommonJS loader, in place, directly
	 * in this app's own `node_modules` - once this tool stopped bundling
	 * the app itself (see the class doc), there's no scratch copy or
	 * alias indirection left to apply these to instead. A no-op for any
	 * package that isn't actually one of this app's dependencies, and
	 * (see `LAZY_BARREL_MARKER`'s own doc) for one already patched.
	 */
	private async applyNodeModulesPatches(cwdUri: Uri): Promise<void> {
		for (const dependencyPath of CHANGE_CASE_DEPENDENCY_PATHS) {
			const source = await this.readPackageFile(cwdUri, dependencyPath, 'dist/index.js');
			if (source === undefined || source.startsWith(CHANGE_CASE_PATCH_MARKER)) {
				continue;
			}
			await this.writePackageFile(cwdUri, dependencyPath, 'dist/index.js', CHANGE_CASE_CJS_REPLACEMENT);
		}

		let scopedPackages: [string, FileType][];
		try {
			scopedPackages = await workspace.fs.readDirectory(Uri.joinPath(cwdUri, 'node_modules', LAZY_BARREL_SCOPE));
		} catch {
			scopedPackages = [];
		}
		for (const [name] of scopedPackages) {
			// No `FileType.Directory` check here - a package symlinked in by
			// a package manager (pnpm, npm workspace links) doesn't reliably
			// report that bit (confirmed directly against @vscode/test-web's
			// own filesystem provider: a symlinked directory's entry comes
			// back as bare `FileType.SymbolicLink`, with no `Directory` bit
			// combined in at all, despite that being VS Code's own
			// documented convention for `FileStat.type`). `readPackageFile`
			// below already no-ops (returns `undefined`) for anything that
			// isn't a real, readable `lib/index.js` underneath, the same way
			// it already does for a name that isn't one of this app's
			// dependencies at all.
			if (!name.startsWith(LAZY_BARREL_PACKAGE_PREFIX)) {
				continue;
			}
			const packageName = `${LAZY_BARREL_SCOPE}/${name}`;
			const barrelSource = await this.readPackageFile(cwdUri, packageName, 'lib/index.js');
			if (barrelSource === undefined || barrelSource.startsWith(LAZY_BARREL_MARKER)) {
				continue;
			}
			const lazyBarrelSource = await this.readPackageFile(cwdUri, packageName, 'lib/lazy-index.js');
			if (lazyBarrelSource === undefined) {
				continue;
			}
			await this.writePackageFile(cwdUri, packageName, 'lib/index.js', `${LAZY_BARREL_MARKER}\n${lazyBarrelSource}`);
		}
	}

	/**
	 * Transpiles every `.ts` file directly inside `LAMBDA_ASSET_DIR` (if
	 * that directory exists at all - most apps have no Lambda assets of
	 * their own) to a sibling `.js`, via the real `esbuild` component -
	 * see `LAMBDA_ASSET_DIR`'s own doc for why `esbuild`, not `tsc`.
	 * `--outdir` rather than per-file `--outfile`s: with every entry
	 * point sharing one directory, esbuild's own `outbase` inference
	 * already writes each output right back into that same directory.
	 */
	private async transpileLambdaAssets(cwd: string, cwdUri: Uri, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<boolean> {
		const lambdaDirUri = Uri.joinPath(cwdUri, LAMBDA_ASSET_DIR);
		let entries: [string, FileType][];
		try {
			entries = await workspace.fs.readDirectory(lambdaDirUri);
		} catch {
			return true;
		}
		const tsFiles = entries.filter(([name, type]) => type === FileType.File && name.endsWith('.ts')).map(([name]) => name);
		if (tsFiles.length === 0) {
			return true;
		}
		const code = await this.esbuild.run(
			[...tsFiles.map((name) => `${LAMBDA_ASSET_DIR}/${name}`), `--outdir=${LAMBDA_ASSET_DIR}`, '--platform=node', '--format=cjs'],
			cwd,
			stdio,
			rootFileSystem
		);
		return code === 0;
	}

	/**
	 * Compiles the app's TypeScript sources with the real `tsc` component
	 * (bare invocation - picks up the app's own `tsconfig.json`), transpiles
	 * any Lambda asset sources with the real `esbuild` component (see
	 * `transpileLambdaAssets`'s own doc), then applies
	 * `applyNodeModulesPatches`. There's no app-bundling step: every CDKTN
	 * export reads the app's own (now-compiled) entry point and its real
	 * `node_modules` directly off the `/workspace` mount itself (see the
	 * class doc).
	 */
	private async compileApp(cwd: string, cwdUri: Uri, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<boolean> {
		const tscCode = await this.tsc.run([], cwd, stdio, rootFileSystem);
		if (tscCode !== 0) {
			return false;
		}
		if (!(await this.transpileLambdaAssets(cwd, cwdUri, stdio, rootFileSystem))) {
			return false;
		}
		await this.applyNodeModulesPatches(cwdUri);
		return true;
	}

	/**
	 * Instantiates the CDKTN component once for one call into it, with the
	 * real workspace mounted at `/workspace` (see `createFilesystem`) and
	 * `local:cdktn/terraform-executor` satisfied by `terraformExecutor` -
	 * unreachable through this tool's own call pattern (see
	 * `createUnsupportedTerraformExecutor`'s doc), but required for the
	 * component to instantiate at all.
	 *
	 * `wasi:clocks/monotonic-clock` is patched with a real (preview3) import
	 * scope's `waitFor`/`waitUntil` on top of the preview2 one, same as
	 * `tofuTool.ts`'s own `wasi:http/client`/`wasi:http/types` overlay and
	 * for the same reason: jco's own sync-call bridge (needed because
	 * `local:cdktn/terraform-executor`'s functions are plain synchronous WIT
	 * funcs - see `TerraformExecutor`'s doc) calls a `waitFor`/`waitUntil`
	 * pair on this import that `@bytecodealliance/preview2-shim`'s clock
	 * never defines, only `@bytecodealliance/preview3-shim`'s does
	 * (confirmed directly: without this, instantiation fails with
	 * "unexpectedly undefined instance import 'waitFor'"). Patched onto the
	 * same unversioned key `createPreview2ImportScope` itself uses
	 * (confirmed directly: its own keys have no `@0.2.12` suffix) rather
	 * than a versioned alias nobody reads, and merged rather than replaced
	 * outright - the preview3 shim's clock object only adds `waitFor`/
	 * `waitUntil`; it doesn't implement `subscribeDuration`/
	 * `subscribeInstant` at all, which this component still needs from the
	 * preview2 one.
	 */
	private async runComponent<T>(stdio: Stdio, use: (exports: CdktnExports) => Promise<T>, workspaceUri: Uri): Promise<T> {
		const component = await this.getComponent();
		const wasm2 = await Wasm2.load();
		return wasm2.preview3.runPreview2Component(
			component,
			this.getCoreModuleLoader(),
			async () => {
				const cli = {
					arguments: [],
					environment: {},
					initialCwd: WORKSPACE_MOUNT_POINT,
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				};
				const filesystem = await this.createFilesystem(wasm2, workspaceUri);
				const preview2Scope = await wasm2.preview3.createPreview2ImportScope({ cli, filesystem });
				const preview3Scope = await wasm2.preview3.createImportScope({ cli, filesystem });
				const monotonicClock = {
					...(preview2Scope.imports as Record<string, unknown>)['wasi:clocks/monotonic-clock'] as object,
					...(preview3Scope.imports as Record<string, unknown>)['wasi:clocks/monotonic-clock'] as object
				};
				return {
					imports: {
						...(preview2Scope.imports as Record<string, unknown>),
						'wasi:clocks/monotonic-clock': monotonicClock,
						'local:cdktn/terraform-executor': this.terraformExecutor
					},
					dispose: async () => {
						await preview2Scope.dispose();
						await preview3Scope.dispose();
					}
				};
			},
			use
		);
	}

	private async callExport(name: 'synthesize' | 'listStacks', cwdUri: Uri, stdio: Stdio): Promise<number> {
		return this.runComponent(stdio, async (exports) => {
			try {
				const result = await exports[name]();
				writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
				return 0;
			} catch (error) {
				const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
				writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
				return 1;
			}
		}, cwdUri);
	}

	/** `cdktf.out/manifest.json`, written by `synthesize`'s own `app.synth()` call - the same file a real `cdktn-cli` run reads to find each stack's own working directory. */
	private async readManifest(cwdUri: Uri): Promise<{ stacks?: Record<string, { workingDirectory?: string }> } | undefined> {
		try {
			const bytes = await workspace.fs.readFile(Uri.joinPath(cwdUri, OUT_DIR, 'manifest.json'));
			return JSON.parse(new TextDecoder().decode(bytes)) as { stacks?: Record<string, { workingDirectory?: string }> };
		} catch {
			return undefined;
		}
	}

	/** `deploy`/`diff`/`destroy` only support an app that synthesizes exactly one stack - there's no stack selector, matching the CDKTN component's own `deploy`/`diff`/`destroy` restriction (see cdk-terrain's `world.wit`). */
	private async singleStack(cwdUri: Uri, stdio: Stdio): Promise<StackLocation | undefined> {
		const manifest = await this.readManifest(cwdUri);
		if (manifest === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot read ${OUT_DIR}/manifest.json\n`));
			return undefined;
		}
		const ids = Object.keys(manifest.stacks ?? {});
		if (ids.length !== 1) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: deploy/diff/destroy need exactly one synthesized stack, found ${ids.length}${ids.length ? ` (${ids.join(', ')})` : ''}\n`));
			return undefined;
		}
		const [stackId] = ids;
		const workingDirectory = manifest.stacks?.[stackId]?.workingDirectory;
		if (workingDirectory === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: ${OUT_DIR}/manifest.json's stack '${stackId}' has no workingDirectory\n`));
			return undefined;
		}
		return { stackId, workingDirectory };
	}

	/** Same adjustment the fixed demo stack previously needed, applied in place to the real app's own synthesized file on disk - `tofu init` otherwise fails on the `http` backend CDKTF writes, and on a real `hashicorp/aws` provider source `tofu init` can't download here (see git history for the fuller rationale). */
	private async adjustStackFileOnDisk(cwdUri: Uri, stack: StackLocation, stdio: Stdio): Promise<void> {
		const fileUri = Uri.joinPath(cwdUri, OUT_DIR, stack.workingDirectory, REAL_SYNTH_FILE_NAME);
		const json = new TextDecoder().decode(await workspace.fs.readFile(fileUri));
		await workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
		writeTo(stdio, 'out')(new TextEncoder().encode(`Adjusted ${OUT_DIR}/${stack.workingDirectory}/${REAL_SYNTH_FILE_NAME} for the WASI tofu build\n`));
	}

	/**
	 * `deploy`/`diff`/`destroy`: synthesizes the app through the CDKTN
	 * component, then drives the real `tofu` component - `init` then
	 * `apply`/`plan`/`destroy` - against the one synthesized stack's
	 * working directory, in place of the component's own `deploy`/`diff`/
	 * `destroy` exports (see `createUnsupportedTerraformExecutor`'s doc).
	 */
	private async runLifecycle(subcommand: 'deploy' | 'diff' | 'destroy', cwd: string, cwdUri: Uri, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const synthCode = await this.callExport('synthesize', cwdUri, stdio);
		if (synthCode !== 0) {
			return synthCode;
		}
		const stack = await this.singleStack(cwdUri, stdio);
		if (stack === undefined) {
			return 1;
		}
		await this.adjustStackFileOnDisk(cwdUri, stack, stdio);

		// cwd.replace(...): webshell cwds are never root ('/'), so this
		// never produces a double slash.
		const stackDir = `${cwd.replace(/\/$/, '')}/${OUT_DIR}/${stack.workingDirectory}`;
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

	private async execute(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const subcommand = args[0] ?? '';

		if (HELP_ALIASES.has(subcommand)) {
			writeTo(stdio, 'out')(new TextEncoder().encode(`${HELP_TEXT}\n`));
			return 0;
		}

		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}

		if (subcommand === 'version' || subcommand === '--version') {
			return this.runComponent(stdio, async (exports) => {
				try {
					const result = await exports.version();
					writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
					return 0;
				} catch (error) {
					const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
					writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
					return 1;
				}
			}, cwdUri);
		}

		const resolved = ALIASES[subcommand] ?? subcommand;
		if (!SUBCOMMANDS.has(resolved)) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: unknown command '${subcommand}'. Run "cdktn help" for the list of commands.\n`));
			return 1;
		}

		if (!(await this.hasCdktfJson(cwdUri))) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: no cdktf.json found in '${cwd}' - run this command from a CDKTF app's root directory\n`));
			return 1;
		}

		if (!(await this.compileApp(cwd, cwdUri, stdio, rootFileSystem))) {
			return 1;
		}

		if (resolved === 'synth') {
			return this.callExport('synthesize', cwdUri, stdio);
		}
		if (resolved === 'list-stacks') {
			return this.callExport('listStacks', cwdUri, stdio);
		}
		return this.runLifecycle(resolved as 'deploy' | 'diff' | 'destroy', cwd, cwdUri, stdio, rootFileSystem);
	}
}
