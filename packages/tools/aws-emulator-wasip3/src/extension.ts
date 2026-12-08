import { ExtensionContext } from 'vscode';

import { WebShell } from '@vscode/webshell/client';

import { EmulatorTool } from './emulatorTool';
import { EMULATOR_ENDPOINT, loadEmulator } from './emulator';

/** Cross-extension API - consumed by aws-cdk-wasip2/aws-cli-wasip2/opentofu-wasip3 via `extensionDependencies` + `vscode.extensions.getExtension('playground.aws-emulator-wasip3').exports`, since the `emulator/` wasm bundle only exists inside this package. */
export interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

export async function activate(context: ExtensionContext): Promise<AwsEmulatorApi> {
	const webshell = await WebShell.load();
	new EmulatorTool(context).contributeHandlers(webshell);
	return {
		EMULATOR_ENDPOINT,
		loadEmulator: () => loadEmulator(context.extensionUri)
	};
}
