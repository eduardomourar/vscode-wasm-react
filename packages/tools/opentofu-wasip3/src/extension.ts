import { ExtensionContext, extensions } from 'vscode';

import { WebShell } from '@vscode/webshell/client';

import { TofuTool } from './tofuTool';

interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

/** Cross-extension API - `playground.terraconstructs-wasip2` drives `tofu init`/`apply`/`plan`/`destroy` directly, via `extensionDependencies` + `vscode.extensions.getExtension('playground.opentofu-wasip3').exports`. */
export interface OpentofuApi {
	run: TofuTool['run'];
}

async function getEmulatorApi(): Promise<AwsEmulatorApi> {
	const ext = extensions.getExtension<AwsEmulatorApi>('playground.aws-emulator-wasip3');
	if (ext === undefined) {
		throw new Error('playground.aws-emulator-wasip3 not found - check extensionDependencies');
	}
	return ext.isActive ? ext.exports : await ext.activate();
}

export async function activate(context: ExtensionContext): Promise<OpentofuApi> {
	const webshell = await WebShell.load();
	const emulator = await getEmulatorApi();
	const tofu = new TofuTool(context, emulator);
	tofu.contributeHandlers(webshell);
	return { run: tofu.run.bind(tofu) };
}
