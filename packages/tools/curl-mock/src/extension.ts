import { ExtensionContext, extensions } from 'vscode';

import { WebShell } from '@vscode/webshell/client';

import { CurlTool } from './curlTool';

interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

async function getEmulatorApi(): Promise<AwsEmulatorApi> {
	const ext = extensions.getExtension<AwsEmulatorApi>('playground.aws-emulator-wasip3');
	if (ext === undefined) {
		throw new Error('playground.aws-emulator-wasip3 not found - check extensionDependencies');
	}
	return ext.isActive ? ext.exports : await ext.activate();
}

export async function activate(_context: ExtensionContext): Promise<void> {
	const webshell = await WebShell.load();
	const emulator = await getEmulatorApi();
	await emulator.loadEmulator();
	new CurlTool().contributeHandlers(webshell);
}
