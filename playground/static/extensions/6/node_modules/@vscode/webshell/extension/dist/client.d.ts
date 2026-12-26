export type { WebShellApi } from './api';
export type { CommandHandler, HandlerTarget } from './types';
import type { WebShellApi } from './api';
/**
 * Loads the Webshell extension's public API, the same way
 * `@eduardomourar/vscode-wasm-wasi/v1`'s `Wasm` namespace loads `wasm-wasi-core`'s.
 */
export declare namespace WebShell {
    function load(): Promise<WebShellApi>;
}
//# sourceMappingURL=client.d.ts.map