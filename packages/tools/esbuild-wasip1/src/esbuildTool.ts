import { ExtensionContext, Uri } from 'vscode';

import type { RootFileSystem, Stdio, Wasm } from '@vscode/wasm-wasi/v1';
import { Wasm as WasmV1 } from '@vscode/wasm-wasi/v1';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

/**
 * Runs the official wasip1 build of esbuild (`esbuild.wasm`, from
 * `@esbuild/wasi-preview1` - see bin/build-esbuild-preview1.sh) as a plain
 * WASI command - the same Go CLI entry point the native binary uses when
 * invoked with argv (confirmed directly: `--version`/`--bundle
 * --outfile=...` both work under `wasmtime run`), not the service-mode
 * binary protocol the `esbuild-wasm` npm package's JS API speaks for its
 * programmatic interface.
 *
 * `cdktnTool.ts`'s dynamic-app path drives this directly (not through the
 * webshell command table) to bundle a real app's compiled JS entry point
 * before handing the bundle source to the terraconstructs component's own
 * `synthesizeApp` export - marking `cdktn`/`constructs`/`terraconstructs`/
 * third-party construct libraries `--external` so the bundle only contains
 * the app's own code, matching what that component's own statically-linked
 * copies (or vendored manifest, for third-party libraries) already provide.
 *
 * Same cwd-as-root convention as `tscTool.ts`'s `TscTool`, for the same
 * reason: wasip1 has no `chdir` concept, so esbuild's own relative path
 * resolution (confirmed directly: an explicit "/"-mounted guest root is
 * required, "/work"-style subdirectory mounts fail with "Cannot read
 * directory ..") needs the shell's actual cwd mounted as the process root.
 */
export class EsbuildTool {

	private readonly context: ExtensionContext;
	private wasm: Promise<Wasm> | undefined;
	private module: Promise<WebAssembly.Module> | undefined;

	constructor(context: ExtensionContext) {
		this.context = context;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('esbuild', async (_command, args, cwd, stdio, rootFileSystem) => {
			return this.run(args, cwd, stdio, rootFileSystem);
		});
	}

	/** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives this to bundle a real app's compiled entry point. */
	public async run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const wasm = await this.getWasm();
		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`esbuild: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}
		const module = await this.getModule(wasm);
		const process = await wasm.createProcess('esbuild', module, {
			args,
			stdio,
			mountPoints: [{ kind: 'vscodeFileSystem', uri: cwdUri, mountPoint: '/' }]
		});
		return process.run();
	}

	private getWasm(): Promise<Wasm> {
		if (this.wasm === undefined) {
			this.wasm = WasmV1.load();
		}
		return this.wasm;
	}

	private async getModule(wasm: Wasm): Promise<WebAssembly.Module> {
		if (this.module === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'esbuild-preview1', 'esbuild.wasm');
			this.module = wasm.compile(uri);
		}
		return this.module;
	}
}
