//@ts-check
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const webDir = path.resolve(process.env.AWS_EMULATOR_WEB_DIR ?? path.join(__dirname, '..', '..', '..', '..', '..', 'aws-emulator', 'core', 'embedded-console', 'web'));
const outDir = path.resolve(__dirname, '..', 'emulator');

/** @type esbuild.Plugin */
const vendorShims = {
	name: 'vendor-shims',
	setup(build) {
		build.onResolve({ filter: /^@bytecodealliance\/preview[23]-shim\// }, (args) => {
			const [, version, entry] = /^@bytecodealliance\/(preview[23]-shim)\/(.+)$/.exec(args.path);
			return { path: path.join(webDir, 'vendor', version, `${entry}.js`) };
		});
		build.onResolve({ filter: /floci-backend\/router\.js$/ }, (args) => ({ path: args.path, external: true }));
	}
};

async function main() {
	fs.rmSync(outDir, { recursive: true, force: true });
	await esbuild.build({
		entryPoints: [path.join(webDir, 'external-dispatch-bridge.js')],
		outdir: outDir,
		format: 'esm',
		bundle: true,
		splitting: true,
		platform: 'browser',
		target: 'es2024',
		plugins: [vendorShims],
		external: ['node:*'],
		logLevel: 'error'
	});
	let linked = 0;
	for (const entry of fs.readdirSync(webDir, { withFileTypes: true })) {
		if (!entry.isDirectory() || !entry.name.startsWith('jco-out-')) {
			continue;
		}
		for (const file of fs.readdirSync(path.join(webDir, entry.name))) {
			if (file.endsWith('.wasm')) {
				fs.symlinkSync(path.join(webDir, entry.name, file), path.join(outDir, file));
				linked++;
			}
		}
	}
	console.log(`emulator bundle written to ${outDir} (${linked} wasm files linked)`);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
