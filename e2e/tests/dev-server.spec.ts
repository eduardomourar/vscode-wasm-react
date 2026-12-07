import { test } from '@playwright/test';
import { runDevServer, type DevServerHandle } from 'vscode-wasm-react/dev-server';
import { waitForWorkbench } from './support/workbench.js';

const PORT = 3101;

let server: DevServerHandle;

test.beforeAll(async () => {
	server = await runDevServer({ extensions: [], port: PORT });
});

test.afterAll(() => {
	server.close();
});

test('vscode-web workbench renders via the dev server', async ({ page }) => {
	await page.goto(`http://localhost:${PORT}`);
	await waitForWorkbench(page);
});
