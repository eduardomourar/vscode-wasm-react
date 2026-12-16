import { ExtensionContext, Uri } from 'vscode';
import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview2ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';
import type { MessageApi, WordCountApi } from './dependencies';

const PROGRAM_NAME = 'report';
const REPORT_FILE = 'report.txt';

interface ReportExports {
	run: {
		run(): void | Promise<void>;
	};
	readonly _util: {
		isComponentError(value: unknown): value is Error & { readonly payload: unknown };
	};
}

/**
 * Runs a WASI Preview 2 component against the shell's current directory,
 * then drives the Preview 1 and Preview 3 examples on the file it wrote.
 */
export class ReportTool {
	private readonly context: ExtensionContext;
	private readonly wordCount: WordCountApi;
	private readonly message: MessageApi;
	private component: Promise<Preview2ComponentFactory<Record<string, unknown>, ReportExports>> | undefined;

	constructor(context: ExtensionContext, wordCount: WordCountApi, message: MessageApi) {
		this.context = context;
		this.wordCount = wordCount;
		this.message = message;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('report', async (_command, _args, cwd, stdio, rootFileSystem) => {
			return this.execute(cwd, stdio, rootFileSystem);
		});
	}

	private async execute(cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number> {
		const cwdUri = await rootFileSystem.toVSCode(cwd);
		if (cwdUri === undefined) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`report: cannot resolve working directory '${cwd}'\n`));
			return 1;
		}
		const status = await this.runReport(cwdUri, stdio);
		if (status !== 0) {
			return status;
		}
		const wordCountStatus = await this.wordCount.run([REPORT_FILE], cwd, stdio, rootFileSystem);
		if (wordCountStatus !== 0) {
			return wordCountStatus;
		}
		return this.message.run([], stdio);
	}

	private async runReport(cwdUri: Uri, stdio: Stdio): Promise<number> {
		const wasm2 = await Wasm2.load();
		return wasm2.preview3.runPreview2Component(
			await this.getComponent(),
			this.getCoreModuleLoader(),
			async () => wasm2.preview3.createPreview2ImportScope({
				cli: {
					arguments: [PROGRAM_NAME, '/', `/${REPORT_FILE}`],
					environment: {},
					initialCwd: '/',
					stdin: { blockingRead: () => new Uint8Array() },
					stdout: { write: writeTo(stdio, 'out') },
					stderr: { write: writeTo(stdio, 'err') }
				},
				filesystem: {
					adapter: await wasm2.preview3.createFilesystemAdapter(),
					preopens: { '/': await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(cwdUri)) }
				}
			}),
			async (exports) => {
				try {
					await exports.run.run();
					return 0;
				} catch (error) {
					const text = exports._util.isComponentError(error) ? String(error.payload) : String(error);
					writeTo(stdio, 'err')(new TextEncoder().encode(`${text}\n`));
					return 1;
				}
			}
		);
	}

	private getComponent(): Promise<Preview2ComponentFactory<Record<string, unknown>, ReportExports>> {
		// A template, not a literal: the generated module is a build output
		// (bin/build-wasm.sh) and must not be required to typecheck this file.
		this.component ??= import(`${Uri.joinPath(this.context.extensionUri, 'wasm', 'report', 'report.js').toString()}`);
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		return (name: string) => WebAssembly.compileStreaming(fetch(Uri.joinPath(extensionUri, 'wasm', 'report', name).toString()));
	}
}
