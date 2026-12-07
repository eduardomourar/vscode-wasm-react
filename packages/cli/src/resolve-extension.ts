import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(import.meta.url);

/**
 * A consumer-supplied VS Code extension: a filesystem path to its directory
 * (the common case today - an in-repo, independently-built extension), or an
 * npm package name (for a future npm-published extension). VS Code web only
 * ever sees a resolved directory containing a manifest either way, so which
 * form a caller used is purely a resolution-time distinction, never a
 * runtime one.
 */
export type ExtensionSpec = string;

/** Resolves `spec` to the absolute directory of its `package.json`. */
export async function resolveExtension(spec: ExtensionSpec): Promise<string> {
	const asPath = path.resolve(spec);
	const stat = await fs.stat(asPath).catch(() => undefined);
	if (stat?.isDirectory()) {
		await fs.access(path.join(asPath, 'package.json'));
		return asPath;
	}
	const manifestPath = require.resolve(`${spec}/package.json`);
	return path.dirname(manifestPath);
}
