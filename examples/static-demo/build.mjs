// Minimal static bundle example: builds a self-contained vscode-web bundle
// with one extension loaded (../dummy-extension). Output goes to ./dist,
// ready to serve from any static host.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHost } from 'vscode-wasm-react-cli';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
	const out = path.join(__dirname, 'dist');
	await buildHost({
		out,
		extensions: [path.join(__dirname, '..', 'dummy-extension')],
	});
	console.log(`Built static bundle at ${out}`);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
