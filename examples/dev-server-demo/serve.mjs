// Minimal dev server example: boots vscode-web with one extension loaded
// (../dummy-extension), for manual testing in a real browser. Stays running
// until killed.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runDevServer } from 'vscode-wasm-react/dev-server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
	const host = 'localhost';
	const port = Number(process.env.PORT ?? 3000);
	await runDevServer({
		extensions: [path.join(__dirname, '..', 'dummy-extension')],
		host,
		port,
	});
	console.log(`\nOpen http://${host}:${port} in your browser.`);
	console.log('A Web Shell opens automatically - run `dummy hello world` in it.');
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
