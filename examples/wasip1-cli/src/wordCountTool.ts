import { ExtensionContext, Uri } from 'vscode';
import type { RootFileSystem, Stdio, Wasm } from '@vscode/wasm-wasi/v1';
import { Wasm as WasmV1 } from '@vscode/wasm-wasi/v1';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

/**
 * Runs a WASI Preview 1 command as a Web Shell command.
 *
 * Preview 1 has no working directory, so the shell's current directory is mounted as the process root.
 */
export class WordCountTool {
	private readonly context: ExtensionContext;
	private wasm: Promise<Wasm> | undefined;
	private module: Promise<WebAssembly.Module> | undefined;

	constructor(context: ExtensionContext) {
		this.context = context;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('wordcount', async (_command, args, cwd, stdio, rootFileSystem) => {
			return this.run(args, cwd, stdio, rootFileSystem);
		});
	}

	/** Callable directly by other extensions, not only as a shell command. */
	public async run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const wasm = await this.getWasm();
		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`wordcount: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}
		const process = await wasm.createProcess('wordcount', await this.getModule(wasm), {
			args,
			stdio,
			mountPoints: [{ kind: 'vscodeFileSystem', uri: cwdUri, mountPoint: '/' }]
		});
		return process.run();
	}

	private getWasm(): Promise<Wasm> {
		this.wasm ??= WasmV1.load();
		return this.wasm;
	}

	private async getModule(wasm: Wasm): Promise<WebAssembly.Module> {
		this.module ??= wasm.compile(Uri.joinPath(this.context.extensionUri, 'wasm', 'wordcount.wasm'));
		return this.module;
	}
}
