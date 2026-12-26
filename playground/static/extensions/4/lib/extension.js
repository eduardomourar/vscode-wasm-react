import { WebShell } from '@vscode/webshell/client';
import { EmulatorTool } from './emulatorTool';
import { EMULATOR_ENDPOINT, loadEmulator } from './emulator';
export async function activate(context) {
    const webshell = await WebShell.load();
    new EmulatorTool(context).contributeHandlers(webshell);
    return {
        EMULATOR_ENDPOINT,
        loadEmulator: () => loadEmulator(context.extensionUri)
    };
}
//# sourceMappingURL=extension.js.map