import { ExtensionContext, extensions } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { ReportTool } from './reportTool';
import type { MessageApi, WordCountApi } from './dependencies';

async function getExtensionApi<T>(id: string): Promise<T> {
	const ext = extensions.getExtension<T>(id);
	if (ext === undefined) {
		throw new Error(`${id} not found - check extensionDependencies`);
	}
	return ext.isActive ? ext.exports : await ext.activate();
}

export async function activate(context: ExtensionContext): Promise<void> {
	const [webshell, wordCount, message] = await Promise.all([
		WebShell.load(),
		getExtensionApi<WordCountApi>('playground.example-wasip1'),
		getExtensionApi<MessageApi>('playground.example-wasip3')
	]);
	new ReportTool(context, wordCount, message).contributeHandlers(webshell);
}
