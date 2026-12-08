import { ExtensionContext, Uri } from 'vscode';

import type { RootFileSystem, Stdio, Wasm } from '@vscode/wasm-wasi/v1';
import { Wasm as WasmV1 } from '@vscode/wasm-wasi/v1';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

/**
 * Runs Microsoft's experimental wasip1 build of the TypeScript compiler
 * (`tsc.wasm`, from `@typescript/typescript-wasip1-wasm` - see
 * bin/build-tsc-preview1.sh) as a plain WASI command.
 *
 * Unlike the AWS CLI/CDK components, this is a classic `_start` binary with
 * no component model involved and no custom imports to satisfy (confirmed
 * by running it under `wasmtime`: its default lib `.d.ts` files are
 * embedded in the binary, so no filesystem wiring is needed for those
 * either) - so `@vscode/wasm-wasi/v1`'s `createProcess` is the right host,
 * and the handler's own `stdio` can be passed straight through instead of
 * going through `writeTo` per write.
 *
 * WASI preview1 has no `chdir` concept, so `tsc`'s own cwd-relative
 * defaults (an implicit `tsconfig.json` lookup, relative paths inside one)
 * resolve against whatever the process's root is - not against any `cwd`
 * the host could otherwise pass it. Mounting just the shell's current
 * directory as that root (rather than the shared `/workspace` tree every
 * other command mounts) is what makes a bare `tsc`/`tsc app.ts` behave
 * like a real local install.
 */
export class TscTool {

	private readonly context: ExtensionContext;
	private wasm: Promise<Wasm> | undefined;
	private module: Promise<WebAssembly.Module> | undefined;

	constructor(context: ExtensionContext) {
		this.context = context;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('tsc', async (_command, args, cwd, stdio, rootFileSystem) => {
			return this.run(args, cwd, stdio, rootFileSystem);
		});
	}

	/** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives this to compile a real app's TypeScript entry point before bundling it. */
	public async run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const wasm = await this.getWasm();
		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`tsc: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}
		const module = await this.getModule(wasm);
		const process = await wasm.createProcess('tsc', module, {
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
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'typescript-preview1', 'tsc.wasm');
			this.module = wasm.compile(uri);
		}
		return this.module;
	}
}
