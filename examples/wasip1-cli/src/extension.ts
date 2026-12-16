import { ExtensionContext } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { WordCountTool } from './wordCountTool';

/** Cross-extension API, consumed by `playground.example-wasip2` through `extensionDependencies` and `getExtension(...).exports`. */
export interface WordCountApi {
	run: WordCountTool['run'];
}

export async function activate(context: ExtensionContext): Promise<WordCountApi> {
	const webshell = await WebShell.load();
	const tool = new WordCountTool(context);
	tool.contributeHandlers(webshell);
	return { run: tool.run.bind(tool) };
}
