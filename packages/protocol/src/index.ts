/**
 * The postMessage contract between a `VscodeWasmPlayground` host page and the
 * iframe it embeds.
 *
 * This is the host-page side of the contract only. The iframe side (the
 * `index.html` template in `vscode-wasm-react-host-assets`, and the
 * `BroadcastChannel` relay in `ext-memfs-bridge`) keeps
 * its own plain string literals in sync with these by hand - both are plain,
 * unbundled scripts that don't import npm packages at runtime, so there's no
 * way to share this module with them directly.
 */

export const OPEN_FILE_MESSAGE_TYPE = 'playground:open-file';
export const SEED_MESSAGE_TYPE = 'playground:seed';
export const READY_MESSAGE_TYPE = 'playground:ready';
export const ERROR_MESSAGE_TYPE = 'playground:error';

export interface OpenFileMessage {
	type: typeof OPEN_FILE_MESSAGE_TYPE;
	path: string;
}

/** [relativePath, textContent] - the same shape ext-memfs-bridge's MemFS.seed() has always taken. */
export type SeedFile = readonly [path: string, content: string];

export interface SeedMessage {
	type: typeof SEED_MESSAGE_TYPE;
	files: readonly SeedFile[];
}

export interface ReadyMessage {
	type: typeof READY_MESSAGE_TYPE;
}

export interface ErrorMessage {
	type: typeof ERROR_MESSAGE_TYPE;
	message: string;
}

/** Sent from the host page into the iframe (`iframe.contentWindow.postMessage`). */
export type HostToGuestMessage = OpenFileMessage | SeedMessage;

/** Sent from the iframe up to the host page (`window.parent.postMessage`). */
export type GuestToHostMessage = ReadyMessage | ErrorMessage;

export function seedFilesToMessage(files: ReadonlyArray<SeedFile>): SeedMessage {
	return { type: SEED_MESSAGE_TYPE, files };
}

export function isGuestToHostMessage(data: unknown): data is GuestToHostMessage {
	return (
		typeof data === 'object' &&
		data !== null &&
		'type' in data &&
		(data.type === READY_MESSAGE_TYPE || data.type === ERROR_MESSAGE_TYPE)
	);
}
