//@ts-check
const esbuild = require('esbuild');

async function buildExtension() {
	await esbuild.build({
		entryPoints: ['src/extension.ts'],
		outfile: 'dist/extension.js',
		format: 'cjs',
		bundle: true,
		external: ['vscode'],
		target: 'es2020',
		platform: 'browser',
		sourcemap: true,
	});
}

// Type-stripping only (`bundle: false`) - every import specifier in these three files is
// already either a real relative path or, for the ones `bin/build-aws-emulator-wasip3.sh`'s
// own `--map` flags control, gets rewritten at the SOURCE (the generated
// `wasm/emulator-*/*.js`) rather than here. Bundling them would defeat that: esbuild's
// code-splitting always flattens a dynamically-imported chunk to a hashed name directly
// under `outdir`, which would separate each service's bundled JS from the `.wasm` core
// files `build-aws-emulator-wasip3.sh` already placed next to it.
async function buildEmulatorBridge() {
	await esbuild.build({
		entryPoints: [
			'src/external-dispatch-bridge.ts',
			'src/p3-in-memory-http.ts',
			'src/keyvalue-host.ts',
		],
		outdir: 'wasm',
		bundle: false,
		format: 'esm',
		target: 'es2024',
		platform: 'browser',
	});
	// `@bytecodealliance/preview3-shim`'s own browser build imports several submodules
	// back from `@bytecodealliance/preview2-shim` via bare specifiers - an internal
	// dependency of the PUBLISHED package, outside `build-aws-emulator-wasip3.sh`'s
	// `--map` reach (that only rewrites the generated `wasm/emulator-*/*.js`, not
	// node_modules). Bundling just these small, self-contained shim entry points (no
	// top-level await, no dynamic imports, no Node-only imports) resolves that once here
	// instead, producing a single real, bare-specifier-free file per WASI interface that
	// `wasm/emulator-*/*.js` can `import()` directly. This list has to stay in sync with
	// which `--map` overrides that script actually declares, not the full set either
	// package exports - `sockets` isn't used by any generated component.
	await esbuild.build({
		entryPoints: [
			'@bytecodealliance/preview3-shim/cli',
			'@bytecodealliance/preview3-shim/clocks',
			'@bytecodealliance/preview3-shim/filesystem',
			'@bytecodealliance/preview3-shim/http',
			'@bytecodealliance/preview3-shim/random',
			'@bytecodealliance/preview2-shim/cli',
			'@bytecodealliance/preview2-shim/io',
			'@bytecodealliance/preview2-shim/random',
		],
		outdir: 'wasm/shim',
		bundle: true,
		splitting: false,
		format: 'esm',
		target: 'es2024',
		platform: 'browser',
	});
}

const build = process.argv[2] === 'emulator' ? buildEmulatorBridge : buildExtension;
build().catch((error) => {
	console.error(error);
	process.exit(1);
});
