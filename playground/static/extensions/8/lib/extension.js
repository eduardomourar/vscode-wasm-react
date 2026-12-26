import { extensions } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { TofuTool } from './tofuTool';
async function getEmulatorApi() {
    const ext = extensions.getExtension('playground.aws-emulator-wasip3');
    if (ext === undefined) {
        throw new Error('playground.aws-emulator-wasip3 not found - check extensionDependencies');
    }
    return ext.isActive ? ext.exports : await ext.activate();
}
export async function activate(context) {
    const webshell = await WebShell.load();
    const emulator = await getEmulatorApi();
    const tofu = new TofuTool(context, emulator);
    tofu.contributeHandlers(webshell);
    return { run: tofu.run.bind(tofu) };
}
//# sourceMappingURL=extension.js.map