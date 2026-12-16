import type { RootFileSystem, Stdio } from '@vscode/wasm-wasi/v1';

/** Shape of the exports of `playground.example-wasip1`. */
export interface WordCountApi {
	run(args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem): Promise<number>;
}

/** Shape of the exports of `playground.example-wasip3`. */
export interface MessageApi {
	readonly MESSAGE_ENDPOINT: string;
	run(args: string[], stdio: Stdio): Promise<number>;
}
