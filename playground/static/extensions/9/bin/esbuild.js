//@ts-check
const esbuild = require("esbuild");

/** @type esbuild.BuildOptions */
const webOptions = {
	entryPoints: ["src/extension.ts"],
	outfile: "dist/extension.js",
	format: "cjs",
	bundle: true,
	external: ["vscode"],
	target: "es2020",
	platform: "browser",
	sourcemap: true,
};

esbuild.build(webOptions).catch(() => process.exit(1));

