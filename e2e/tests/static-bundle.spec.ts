import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from '@playwright/test';
import { buildHost } from 'vscode-wasm-react-cli';
import { serveStatic, type StaticServerHandle } from './support/static-server.js';
import { waitForWorkbench } from './support/workbench.js';

const PORT = 3102;

let outDir: string;
let server: StaticServerHandle;

test.beforeAll(async () => {
	outDir = await fs.mkdtemp(path.join(os.tmpdir(), 'vscode-wasm-react-e2e-'));
	await buildHost({ out: outDir, extensions: [] });
	server = await serveStatic(outDir, PORT);
});

test.afterAll(async () => {
	await server.close();
	await fs.rm(outDir, { recursive: true, force: true });
});

test('vscode-web workbench renders from the built static bundle', async ({ page }) => {
	await page.goto(`http://localhost:${PORT}`);
	await waitForWorkbench(page);
});
