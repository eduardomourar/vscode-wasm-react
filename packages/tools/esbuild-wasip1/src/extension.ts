import { ExtensionContext } from 'vscode';

import { WebShell } from '@vscode/webshell/client';

import { EsbuildTool } from './esbuildTool';

/** Cross-extension API - `playground.terraconstructs-wasip2` bundles a real app's compiled entry point directly, via `extensionDependencies` + `vscode.extensions.getExtension('playground.esbuild-wasip1').exports`. */
export interface EsbuildWasiApi {
	run: EsbuildTool['run'];
}

export async function activate(context: ExtensionContext): Promise<EsbuildWasiApi> {
	const webshell = await WebShell.load();
	const esbuild = new EsbuildTool(context);
	esbuild.contributeHandlers(webshell);
	return { run: esbuild.run.bind(esbuild) };
}
