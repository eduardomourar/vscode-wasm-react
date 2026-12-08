import { ExtensionContext } from 'vscode';

import { WebShell } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

export async function activate(_context: ExtensionContext): Promise<void> {
	const webshell = await WebShell.load();
	webshell.registerCommandHandler('dummy', async (_command, args, _cwd, stdio) => {
		writeTo(stdio, 'out')(new TextEncoder().encode(`dummy: ${args.join(' ')}\n`));
		return 0;
	});
}
