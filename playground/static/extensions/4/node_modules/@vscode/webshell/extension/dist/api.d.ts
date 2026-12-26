import { ExtensionContext } from 'vscode';
import { CommandHandler } from './types';
/**
 * The public, cross-extension surface for contributing commands to the Web
 * Shell. Returned by `activate()`; reached by other extensions through
 * `vscode.extensions.getExtension('ms-vscode.webshell')`.
 */
export interface WebShellApi {
    /**
     * The version of the Webshell API and the extension version, following
     * semver semantics.
     */
    readonly versions: {
        api: number;
        extension: string;
    };
    /**
     * Registers a handler for a top-level shell command.
     *
     * @param command The command name, as typed at the shell prompt.
     * @param handler Invoked with the command's arguments whenever a user
     * runs `command` in a Web Shell terminal.
     */
    registerCommandHandler(command: string, handler: CommandHandler): void;
    /**
     * Removes a previously registered command handler.
     */
    unregisterCommandHandler(command: string): void;
}
export declare class ApiLoader {
    private readonly context;
    constructor(context: ExtensionContext);
    load(): WebShellApi;
    load(apiVersion: 1): WebShellApi;
}
//# sourceMappingURL=api.d.ts.map