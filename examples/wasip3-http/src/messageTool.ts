import type { Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview3ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';
import { ExtensionContext, Uri } from 'vscode';
import { MESSAGE_ENDPOINT, installMockApi } from './mockApi';

const PROGRAM_NAME = 'message';

/** Runs a WASI Preview 3 command component, with the async `wasi:http` client served by the mock API. */
export class MessageTool {
	private readonly context: ExtensionContext;
	private component: Promise<Preview3ComponentFactory<Record<string, unknown>>> | undefined;

	constructor(context: ExtensionContext) {
		this.context = context;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('message', async (_command, args, _cwd, stdio) => {
			return this.run(args, stdio);
		});
	}

	/** Callable directly by other extensions, not only as a shell command. */
	public async run(args: string[], stdio: Stdio): Promise<number> {
		installMockApi();
		const wasm2 = await Wasm2.load();
		return wasm2.preview3.runCommand(
			await this.getComponent(),
			this.getCoreModuleLoader(),
			async () => wasm2.preview3.createImportScope({
				cli: {
					arguments: [PROGRAM_NAME, ...args],
					environment: { MESSAGE_ENDPOINT },
					initialCwd: '/',
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				},
				// The import scope requires a filesystem even though this component never opens a file.
				filesystem: {
					adapter: await wasm2.preview3.createFilesystemAdapter(),
					preopens: { '/': await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle()) }
				}
			})
		);
	}

	private getComponent(): Promise<Preview3ComponentFactory<Record<string, unknown>>> {
		// A template, not a literal: the generated module is a build output
		// (bin/build-wasm.sh) and must not be required to typecheck this file.
		this.component ??= import(`${Uri.joinPath(this.context.extensionUri, 'wasm', 'fetch', 'fetch.js').toString()}`);
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		return (name: string) => WebAssembly.compileStreaming(fetch(Uri.joinPath(extensionUri, 'wasm', 'fetch', name).toString()));
	}
}
