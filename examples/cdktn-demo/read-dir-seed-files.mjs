// Converts a real directory on disk into the (path, content) pairs
// runDevServer expects as seedFiles, since it mounts a temp folder rather
// than the directory itself. Skips node_modules and generated/build output
// so workshop's node_modules isn't copied into the temp dir.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const SKIP = new Set(['node_modules', '.git', 'cdktf.out', 'tcons-staging', '.terraform']);

export async function readDirAsSeedFiles(dir) {
	const seedFiles = [];
	async function walk(current, relPrefix) {
		for (const entry of await readdir(current, { withFileTypes: true })) {
			if (SKIP.has(entry.name)) continue;
			const absolute = path.join(current, entry.name);
			const relative = path.join(relPrefix, entry.name);
			if (entry.isDirectory()) {
				await walk(absolute, relative);
			} else if (entry.isFile()) {
				seedFiles.push([relative, await readFile(absolute, 'utf8')]);
			}
		}
	}
	await walk(dir, '');
	return seedFiles;
}
