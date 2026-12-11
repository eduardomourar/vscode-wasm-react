// Serves VS Code for Web with the cdktn/tofu/aws/tsc/esbuild/emulator Web
// Shell commands loaded, for manual testing in a real browser. Stays
// running until killed. wasm-wasi-core, webshell, and the generic
// bootstrap/memfs-bridge extensions are supplied automatically by
// vscode-wasm-react's dev server. Mirrors aws-cdk's own .agents/playground
// dev harness, minus the aws-cdk-wasip2 tool this demo has no use for.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runDevServer } from 'vscode-wasm-react/dev-server';
import { readDirAsSeedFiles } from './read-dir-seed-files.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOOLS_DIR = path.resolve(__dirname, '..', '..', 'packages', 'tools');
const TOOLS = ['aws-emulator-wasip3', 'aws-cli-wasip2', 'opentofu-wasip3', 'typescript-wasip1', 'esbuild-wasip1', 'cdktn-wasip2'];

async function main() {
	const host = 'localhost';
	const port = Number(process.env.PORT ?? 3000);
	const seedFiles = await readDirAsSeedFiles(path.join(__dirname, 'workshop'));
	await runDevServer({
		extensions: TOOLS.map((name) => path.join(TOOLS_DIR, name)),
		seedFiles,
		host,
		port,
	});
	console.log(`\nOpen http://${host}:${port} in your browser.`);
	console.log('A Web Shell opens automatically - run e.g. `cdktn synth` or `cdktn deploy` in it.');
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
