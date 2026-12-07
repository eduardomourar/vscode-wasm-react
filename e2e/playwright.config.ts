import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	timeout: 180_000,
	expect: { timeout: 30_000 },
	// Each test boots a full vscode-web session - run them one at a time
	// rather than contending for CPU across parallel workers.
	workers: 1,
	reporter: 'list',
	use: {
		headless: true
	}
});
