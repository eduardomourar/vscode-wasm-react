import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';

import { resolveExtension, type ExtensionSpec } from './resolve-extension.js';
import { pinnedVscodeBuild, type VscodeBuildRef } from './fetch-vscode-web.js';

const require = createRequire(import.meta.url);

export interface BuildHostOptions {
	/**
	 * Output directory. The VS Code build is copied in and self-contained,
	 * but each extension under static/extensions/ is a symlink back to its
	 * source package (see linkDir) - not portable to another machine or
	 * CI runner until a publish step resolves those symlinks to real files.
	 */
	out: string;
	/** Consumer-supplied extension(s), in addition to the generic ones this package always includes (wasm-wasi-core, webshell, ext-bootstrap, ext-memfs-bridge). */
	extensions?: ExtensionSpec[];
	cacheDir?: string;
	build?: VscodeBuildRef;
}

async function copyDir(src: string, dest: string): Promise<void> {
	await fs.cp(src, dest, { recursive: true });
}

/**
 * Links `dest` to the already-built `src` directory instead of copying it -
 * extension packages live on disk once, in their own package directory;
 * the static bundle just needs to point `static/extensions/N` at it. Clears
 * any existing `dest` first so rebuilds (e.g. a shrunk extension list) don't
 * leave stale entries behind.
 */
async function linkDir(src: string, dest: string): Promise<void> {
	await fs.rm(dest, { recursive: true, force: true });
	await fs.symlink(path.resolve(src), dest, 'dir');
}

function hostAssetsDir(): string {
	const manifestPath = require.resolve('vscode-wasm-react-host-assets/package.json');
	return path.dirname(manifestPath);
}

function extensionManifestEntries(count: number): string {
	const entries = Array.from({ length: count }, (_, index) => ({
		scheme: '__PG_SCHEME__',
		authority: '__PG_HOST__',
		path: `__PG_PATH_BASE__/static/extensions/${index}`
	}));
	// The surrounding data-settings attribute is itself HTML-entity-escaped
	// (uses &quot; for every "), so this substitution has to match that
	// escaping - the browser unescapes the whole attribute once, as one
	// string, before JSON.parse ever sees it.
	return JSON.stringify(entries).replace(/"/g, '&quot;');
}

/**
 * Builds a local-use static bundle: an index.html generated from
 * vscode-wasm-react-host-assets' template, coi-serviceworker.js, the
 * resolved extension list symlinked into static/extensions/0..N (see
 * linkDir - this output is not relocatable as-is; a publish step must
 * resolve those symlinks to real files before committing/deploying), and
 * the pinned VS Code web build copied into static/build.
 */
export async function buildHost(options: BuildHostOptions): Promise<void> {
	const assetsDir = hostAssetsDir();

	const extensionDirs = [
		await resolveExtension('@vscode/wasm-wasi-core/extension'),
		await resolveExtension('@vscode/webshell/extension'),
		...(await Promise.all((options.extensions ?? []).map(resolveExtension))),
		path.dirname(require.resolve('ext-bootstrap/package.json')),
		path.dirname(require.resolve('ext-memfs-bridge/package.json'))
	];

	await fs.mkdir(options.out, { recursive: true });

	const staticDir = path.join(options.out, 'static');
	const extensionsDir = path.join(staticDir, 'extensions');
	await fs.mkdir(extensionsDir, { recursive: true });
	await Promise.all(extensionDirs.map((dir, index) => linkDir(dir, path.join(extensionsDir, String(index)))));

	const build = await pinnedVscodeBuild(options.cacheDir, options.build);
	await copyDir(build.location, path.join(staticDir, 'build'));

	await fs.copyFile(path.join(assetsDir, 'coi-serviceworker.js'), path.join(options.out, 'coi-serviceworker.js'));

	const template = await fs.readFile(path.join(assetsDir, 'templates', 'index.html'), 'utf8');
	// Matches only the real data-settings occurrence, not the token's own
	// name in the explanatory comment above it - a plain string .replace()
	// would hit that first and never reach the one that matters.
	const html = template.replace(
		'&quot;additionalBuiltinExtensions&quot;:__PG_EXTENSIONS__',
		`&quot;additionalBuiltinExtensions&quot;:${extensionManifestEntries(extensionDirs.length)}`
	);
	await fs.writeFile(path.join(options.out, 'index.html'), html, 'utf8');
}
