import { ExtensionContext, Uri, workspace } from 'vscode';

/** The `aws-emulator-wasip3` extension's cross-extension API - see that package's `extension.ts`. */
interface AwsEmulatorApi {
	readonly EMULATOR_ENDPOINT: string;
	loadEmulator(): Promise<void>;
}

import type { Stdio } from '@vscode/wasm-wasi/v1';
import type { CoreModuleLoader, Preview2ComponentFactory } from '@vscode/wasm-wasi/v2';
import { Wasm2 } from '@vscode/wasm-wasi/v2';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';

const WORKSPACE_MOUNT_POINT = '/workspace';
const TMP_MOUNT_POINT = '/tmp';

/** `clap::Parser::parse()` skips the first argument as the binary name, same as a real argv[0]. */
const PROGRAM_NAME = 'aws';

/** Subcommands that never reach an AWS API, so they don't need the emulator or credentials wired up. */
const LOCAL_COMMANDS = new Set(['', 'help', '--help', '-h', '--version']);

interface AwsCliExports {
	run: {
		run(): void | Promise<void>;
	};
	readonly _util: {
		isComponentError(value: unknown): value is Error & { readonly payload: unknown };
	};
}

/**
 * Static credentials and region satisfying the component's
 * `component:aws-cli/providers` import - built in Rust so the AWS SDK can
 * fetch them without going through `wasi:cli/environment`.
 *
 * The native `providers-adapter` component (composed in for non-browser
 * builds) reads these from the process environment instead, but the
 * browser/jco transpile leaves `component:aws-cli/providers` as a plain
 * host-satisfied import - see `wasm-web-shell`'s `www/src/aws-providers.ts`
 * for the equivalent in its own browser demo.
 */
const EMULATOR_PROVIDERS = {
	provideCredentials: () => ({ accessKeyId: 'test', secretAccessKey: 'test' }),
	provideRegion: (region: string | undefined) => region ?? 'us-east-1'
};

/**
 * Runs the AWS CLI as a wasip2 component through
 * `@vscode/wasm-wasi/v2`'s generic Preview 2 runner.
 *
 * Unlike the CDK component (one export per subcommand), this component only
 * implements the standard `wasi:cli/command` world - a single `run.run()`
 * export that parses `argv` itself via `clap`, the same shape Webshell's
 * busybox-style coreutils component uses. There is no per-subcommand
 * discovery to do here; every real subcommand (`s3`, `lambda`, `ec2`, ...)
 * goes through the AWS SDK and therefore needs the emulator wired up.
 */
export class AwsCliTool {

	private readonly context: ExtensionContext;
	private readonly emulator: AwsEmulatorApi;
	private component: Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCliExports>> | undefined;

	constructor(context: ExtensionContext, emulator: AwsEmulatorApi) {
		this.context = context;
		this.emulator = emulator;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('aws', async (_command, args, _cwd, stdio) => {
			return this.execute(args, stdio);
		});
	}

	private async getComponent(): Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCliExports>> {
		if (this.component === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'aws-cli-preview2', 'aws.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, built on demand - see
			// bin/build-aws-cli-preview2.sh) to exist just to typecheck this file.
			this.component = import(`${uri.toString()}`);
		}
		return this.component;
	}

	private getCoreModuleLoader(): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		// This playground extension only ever runs under @vscode/test-web
		// (no desktop target), so there's no need for webshell's RAL
		// abstraction here - streaming compile from a fetch is always right.
		return (name: string) => WebAssembly.compileStreaming(fetch(Uri.joinPath(extensionUri, 'wasm', 'aws-cli-preview2', name).toString()));
	}

	private async execute(args: string[], stdio: Stdio): Promise<number> {
		const subcommand = args[0] ?? '';
		const wasm2 = await Wasm2.load();

		// The AWS CLI needs scratch space at /tmp (e.g. for file operands used
		// with relative paths it resolves against cwd) independent of the
		// user's workspace. Backed by memory and discarded after this call -
		// nothing under it needs to persist.
		const preopens: Record<string, unknown> = {
			[TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
		};
		const workspaceFolder = workspace.workspaceFolders?.[0];
		if (workspaceFolder !== undefined) {
			preopens[WORKSPACE_MOUNT_POINT] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceFolder.uri));
		}

		const component = await this.getComponent();
		const needsEmulator = !LOCAL_COMMANDS.has(subcommand);
		if (needsEmulator) {
			await this.emulator.loadEmulator();
		}
		return wasm2.preview3.runPreview2Component(
			component,
			this.getCoreModuleLoader(),
			async () => {
				const scope = await wasm2.preview3.createPreview2ImportScope({
					cli: {
						arguments: [PROGRAM_NAME, ...args],
						environment: needsEmulator ? { AWS_ENDPOINT_URL: this.emulator.EMULATOR_ENDPOINT } : {},
						initialCwd: WORKSPACE_MOUNT_POINT,
						stdin: { blockingRead: () => new Uint8Array() },
						stdout: { write: writeTo(stdio, 'out') },
						stderr: { write: writeTo(stdio, 'err') }
					},
					filesystem: {
						adapter: await wasm2.preview3.createFilesystemAdapter(),
						preopens
					}
				});
				return {
					...scope,
					imports: {
						...scope.imports,
						'component:aws-cli/providers': EMULATOR_PROVIDERS
					}
				};
			},
			async (exports) => {
				try {
					await exports.run.run();
					return 0;
				} catch (error) {
					const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
					writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
					return 1;
				}
			}
		);
	}
}
