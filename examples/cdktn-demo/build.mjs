// Builds the self-contained static bundle this demo ships: the generic
// vscode-wasm-react engine plus the cdktn/tofu/aws/tsc/esbuild/emulator Web
// Shell commands, with no seed content baked in - a consuming site (e.g.
// cdktn-website) supplies workspace files at runtime through the
// React component's props instead. Output goes to ./dist, ready to vendor
// into a static host's public/playground/.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHost } from 'vscode-wasm-react-cli';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOOLS_DIR = path.resolve(__dirname, '..', '..', 'packages', 'tools');
const TOOLS = ['aws-emulator-wasip3', 'aws-cli-wasip2', 'opentofu-wasip3', 'typescript-wasip1', 'esbuild-wasip1', 'cdktn-wasip2'];

async function main() {
	const out = path.join(__dirname, 'dist');
	await buildHost({
		out,
		extensions: TOOLS.map((name) => path.join(TOOLS_DIR, name)),
	});
	console.log(`Built static bundle at ${out}`);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
