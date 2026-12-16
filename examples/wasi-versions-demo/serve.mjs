// Serves VS Code for Web with the three WASI examples loaded, for manual
// testing in a real browser. Stays running until killed.
//
// Dependency graph exercised here, mirroring the real tool extensions:
//   example-wasip2 --extensionDependencies--> example-wasip1, example-wasip3
//   all three      --extensionDependencies--> ms-vscode.webshell
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runDevServer } from 'vscode-wasm-react/dev-server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXAMPLES_DIR = path.resolve(__dirname, '..');
const EXTENSIONS = ['wasip1-cli', 'wasip3-http', 'wasip2-filesystem'];

const seedFiles = [
	['hello.txt', 'hello from the workspace\nsecond line\n'],
	['notes/todo.md', '# todo\n- run wordcount\n- run report\n- run message\n']
];

async function main() {
	const host = 'localhost';
	const port = Number(process.env.PORT ?? 3000);
	await runDevServer({
		extensions: EXTENSIONS.map((name) => path.join(EXAMPLES_DIR, name)),
		seedFiles,
		host,
		port,
	});
	console.log(`\nOpen http://${host}:${port} in your browser.`);
	console.log('In the Web Shell run: wordcount hello.txt, message, report');
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
