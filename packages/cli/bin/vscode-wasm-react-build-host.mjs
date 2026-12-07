#!/usr/bin/env node
import { buildHost } from '../lib/build-host.js';

function parseArgs(argv) {
	const options = { extensions: [] };
	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === '--out') options.out = argv[++i];
		else if (arg === '--extension') options.extensions.push(argv[++i]);
		else if (arg === '--quality') options.build = { ...options.build, quality: argv[++i] };
		else if (arg === '--commit') options.build = { ...options.build, commit: argv[++i] };
		else if (arg === '--cache-dir') options.cacheDir = argv[++i];
		else {
			console.error(`vscode-wasm-react-build-host: unrecognized argument ${arg}`);
			process.exit(1);
		}
	}
	if (options.out === undefined) {
		console.error('vscode-wasm-react-build-host: --out <dir> is required');
		process.exit(1);
	}
	return options;
}

const options = parseArgs(process.argv.slice(2));
buildHost(options)
	.then(() => console.log(`vscode-wasm-react: built host bundle at ${options.out}`))
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	});
