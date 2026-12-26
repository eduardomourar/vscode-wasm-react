import { extensions } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { CdktnTool } from './cdktnTool';
async function getExtensionApi(id) {
    const ext = extensions.getExtension(id);
    if (ext === undefined) {
        throw new Error(`${id} not found - check extensionDependencies`);
    }
    return ext.isActive ? ext.exports : await ext.activate();
}
export async function activate(context) {
    const webshell = await WebShell.load();
    const [tofu, tsc, esbuild] = await Promise.all([
        getExtensionApi('playground.opentofu-wasip3'),
        getExtensionApi('playground.typescript-wasip1'),
        getExtensionApi('playground.esbuild-wasip1')
    ]);
    new CdktnTool(context, tofu, tsc, esbuild).contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map