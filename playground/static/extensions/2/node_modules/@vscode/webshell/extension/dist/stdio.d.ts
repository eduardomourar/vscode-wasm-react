import type { Stdio, WasmPseudoterminal } from '@eduardomourar/vscode-wasm-wasi/v1';
export declare function writeTo(stdio: Stdio, sink: 'out' | 'err'): (buffer: Uint8Array) => void;
export declare function nextLine(terminal: WasmPseudoterminal): Promise<string>;
//# sourceMappingURL=stdio.d.ts.map