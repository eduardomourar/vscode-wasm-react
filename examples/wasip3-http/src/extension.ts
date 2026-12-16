import { ExtensionContext } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { MESSAGE_ENDPOINT, installMockApi } from './mockApi';
import { MessageTool } from './messageTool';

/** Cross-extension API, consumed by `playground.example-wasip2` through `extensionDependencies` and `getExtension(...).exports`. */
export interface MessageApi {
	readonly MESSAGE_ENDPOINT: string;
	installMockApi(): void;
	run: MessageTool['run'];
}

export async function activate(context: ExtensionContext): Promise<MessageApi> {
	const webshell = await WebShell.load();
	const tool = new MessageTool(context);
	tool.contributeHandlers(webshell);
	return { MESSAGE_ENDPOINT, installMockApi, run: tool.run.bind(tool) };
}
