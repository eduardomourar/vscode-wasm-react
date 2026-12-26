import type { RootFileSystem, Stdio } from '@eduardomourar/vscode-wasm-wasi/v1';
export type CommandHandler = (command: string, args: string[], cwd: string, stdio: Stdio, rootFileSystem: RootFileSystem) => Promise<number>;
export interface HandlerTarget {
    registerCommandHandler(command: string, handler: CommandHandler): void;
    unregisterCommandHandler(command: string): void;
}
//# sourceMappingURL=types.d.ts.map