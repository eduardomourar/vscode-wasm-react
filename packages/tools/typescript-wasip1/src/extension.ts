import { ExtensionContext } from 'vscode';

import { WebShell } from '@vscode/webshell/client';

import { TscTool } from './tscTool';

/** Cross-extension API - `playground.terraconstructs-wasip2` compiles a real app's TypeScript entry point directly, via `extensionDependencies` + `vscode.extensions.getExtension('playground.typescript-wasip1').exports`. */
export interface TypescriptWasiApi {
	run: TscTool['run'];
}

export async function activate(context: ExtensionContext): Promise<TypescriptWasiApi> {
	const webshell = await WebShell.load();
	const tsc = new TscTool(context);
	tsc.contributeHandlers(webshell);
	return { run: tsc.run.bind(tsc) };
}
