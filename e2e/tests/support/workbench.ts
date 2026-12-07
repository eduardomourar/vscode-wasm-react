import type { Page } from '@playwright/test';

export async function waitForWorkbench(page: Page): Promise<void> {
	await page.waitForSelector('.monaco-workbench', { timeout: 120_000 });
}
