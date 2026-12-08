// Generic playground convenience: shows the classic menu bar and opens a
// Web Shell automatically, so the person using the playground doesn't have
// to drive the command palette themselves.
const vscode = require('vscode');

// Settings that take effect immediately, no reload needed.
const LIVE_SETTINGS = [
	['window.menuBarVisibility', 'hidden'],
	['workbench.startupEditor', 'none'],
	['terminal.integrated.initialHint', false],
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
];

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
