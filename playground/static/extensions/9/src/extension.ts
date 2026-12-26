import { ExtensionContext, extensions } from 'vscode';

import { WebShell } from '@vscode/webshell/client';
import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';

import { CdktnTool } from './cdktnTool';

/** The `run()` shape shared by opentofu-wasip3/typescript-wasip1/esbuild-wasip1's exported cross-extension API. */
interface RunnableApi {
	run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number>;
}

async function getExtensionApi<T>(id: string): Promise<T> {
	const ext = extensions.getExtension<T>(id);
	if (ext === undefined) {
		throw new Error(`${id} not found - check extensionDependencies`);
	}
	return ext.isActive ? ext.exports : await ext.activate();
}

export async function activate(context: ExtensionContext): Promise<void> {
	const webshell = await WebShell.load();
	const [tofu, tsc, esbuild] = await Promise.all([
		getExtensionApi<RunnableApi>('playground.opentofu-wasip3'),
		getExtensionApi<RunnableApi>('playground.typescript-wasip1'),
		getExtensionApi<RunnableApi>('playground.esbuild-wasip1')
	]);
	new CdktnTool(context, tofu, tsc, esbuild).contributeHandlers(webshell);
}
