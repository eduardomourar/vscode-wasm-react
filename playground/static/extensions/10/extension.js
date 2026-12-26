// Generic playground convenience: shows the classic menu bar and opens a
// Web Shell automatically, so the person using the playground doesn't have
// to drive the command palette themselves.
const vscode = require('vscode');

// Settings that take effect immediately, no reload needed.
const LIVE_SETTINGS = [
	['window.menuBarVisibility', 'hidden'],
	['workbench.startupEditor', 'none'],
	['terminal.integrated.initialHint', true],
	// The playground has no GitHub sign-in, so the AI chat and cloud sandbox
	// features only log "No 'github' session" warnings.
	['chat.disableAIFeatures', true],
	['chat.agentHost.cloudSandbox.enabled', false],
	['chat.plugins.enabled', false],
	// Types come from the vendored `.webtypes` folder, so automatic type
	// acquisition only produces blocked npm registry requests.
	['typescript.tsserver.web.typeAcquisition.enabled', false],
];

// Settings that only take effect after a reload in this build - but the
// value itself persists (settings survive a reload on the same origin), so
// applying these only actually reloads once per browser profile, the very
// first time.
const RELOAD_SETTINGS = [
	['workbench.activityBar.location', 'hidden'],
	['workbench.statusBar.visible', false],
	['window.commandCenter', false],
	['workbench.layoutControl.enabled', false],
	['workbench.enableExperiments', false],
];

// A consuming playground (see aws-cdk's serve.mjs) seeds this workspace
// setting with the commands its own run of `runDevServer` actually loaded -
// `@vscode/webshell`'s public `WebShellApi` (from `@vscode/webshell/client`,
// a published package this repo doesn't control the source of) only exposes
// register/unregister, not a way to list what's currently registered, so
// this is the only way this extension can know the list at all.
const WEB_SHELL_COMMANDS_SETTING = 'playground.webShellCommands';

// Registers a `help` command through the Web Shell's own public API (the
// same one every tool extension uses to register itself), so the list is
// still available on demand by typing `help`.
async function registerHelpCommand(commands) {
	const webshellExtension = vscode.extensions.getExtension('ms-vscode.webshell');
	if (webshellExtension === undefined) {
		return;
	}
	const loader = await webshellExtension.activate();
	const webshellApi = loader.load(1);
	webshellApi.registerCommandHandler('help', async (_command, _args, _cwd, stdio) => {
		const descriptor = stdio.out;
		if (descriptor?.kind === 'terminal') {
			await descriptor.terminal.write(new TextEncoder().encode(`Available commands: ${commands.join(', ')}, help\r\n`));
		}
		return 0;
	});
}

async function activate() {
	const config = vscode.workspace.getConfiguration();

	for (const [key, value] of LIVE_SETTINGS) {
		await config.update(key, value, vscode.ConfigurationTarget.Global);
	}

	const pendingReloadSettings = RELOAD_SETTINGS.filter(([key, value]) => config.get(key) !== value);
	if (pendingReloadSettings.length > 0) {
		for (const [key, value] of pendingReloadSettings) {
			await config.update(key, value, vscode.ConfigurationTarget.Global);
		}
		await vscode.commands.executeCommand('workbench.action.reloadWindow');
		return;
	}

	const commands = config.get(WEB_SHELL_COMMANDS_SETTING) ?? [];
	if (commands.length > 0) {
		await registerHelpCommand(commands);
	}

	// `vscode.commands.getCommands()` never lists a contributed command
	// before its owning extension has activated - there's no stub
	// registered ahead of time here. `executeCommand` doesn't have that
	// problem: it resolves the command against the extension manifest and
	// activates webshell lazily, so it succeeds even on the first call.
	// Retry anyway, in case webshell's own dependency (wasm-wasi-core)
	// hasn't finished registering yet.
	for (let i = 0; i < 10; i++) {
		try {
			await vscode.commands.executeCommand('ms-vscode.webshell.create');
			return;
		} catch {
			await new Promise((resolve) => setTimeout(resolve, 200));
		}
	}
	console.error('ext-bootstrap: ms-vscode.webshell.create never succeeded');
}

module.exports = { activate };
