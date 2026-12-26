import { extensions } from 'vscode';
import { WebShell } from '@vscode/webshell/client';
import { CurlTool } from './curlTool';
async function getEmulatorApi() {
    const ext = extensions.getExtension('playground.aws-emulator-wasip3');
    if (ext === undefined) {
        throw new Error('playground.aws-emulator-wasip3 not found - check extensionDependencies');
    }
    return ext.isActive ? ext.exports : await ext.activate();
}
export async function activate(_context) {
    const webshell = await WebShell.load();
    const emulator = await getEmulatorApi();
    await emulator.loadEmulator();
    new CurlTool().contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map