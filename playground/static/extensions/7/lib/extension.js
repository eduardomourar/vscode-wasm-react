import { WebShell } from '@vscode/webshell/client';
import { TscTool } from './tscTool';
export async function activate(context) {
    const webshell = await WebShell.load();
    const tsc = new TscTool(context);
    tsc.contributeHandlers(webshell);
    return { run: tsc.run.bind(tsc) };
}
//# sourceMappingURL=extension.js.map