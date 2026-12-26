import { WebShell } from '@vscode/webshell/client';
import { EsbuildTool } from './esbuildTool';
export async function activate(context) {
    const webshell = await WebShell.load();
    const esbuild = new EsbuildTool(context);
    esbuild.contributeHandlers(webshell);
    return { run: esbuild.run.bind(esbuild) };
}
//# sourceMappingURL=extension.js.map