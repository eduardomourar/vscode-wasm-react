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

const AWS_CLI_VERSION = 'aws-cli-wasm 0.0.1';

/**
 * Every AWS service is transpiled into its own component/directory (see
 * wasm-web-shell's `packages/wasi-engine/build.rs`), so only the invoked
 * service's component is fetched. `s3api` shares the `s3` component (one
 * SDK client). Keep in sync with `SERVICES` in wasm-web-shell's
 * `www/aws-cli/src/index-browser.ts` and `wasi-engine/src/main.rs`.
 */
const SERVICES = new Set([
	'acm', 'apigateway', 'apigatewayv2', 'appconfig', 'application-autoscaling',
	'athena', 'cloudformation', 'cloudfront', 'cloudtrail', 'cloudwatch', 'codebuild',
	'cognito-idp', 'configservice', 'dsql', 'dynamodb', 'ec2', 'ecr', 'ecs', 'efs',
	'eks', 'elasticache', 'elbv2', 'events', 'glacier', 'iam', 'kinesis', 'kms',
	'lambda', 'logs', 'opensearch', 'payment-cryptography', 'rds', 'redshift',
	'route53', 's3', 'sagemaker', 'scheduler', 'secretsmanager', 'ses', 'sns', 'sqs',
	'ssm', 'stepfunctions', 'sts',
]);

const topLevelHelp = (): string =>
	'A WebAssembly-compiled AWS CLI.\n\n' +
	'Usage: aws [OPTIONS] <SERVICE> <SUBCOMMAND>...\n\n' +
	`Services:\n  ${[...SERVICES].join(', ')}, s3api\n\n` +
	"Run `aws <service> --help` for that service's subcommands.\n\n" +
	'Options:\n  -V, --version  Print version\n  -h, --help     Print help';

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
 * `component:providers-adapter/providers` import - built in Rust so the AWS
 * SDK can fetch them without going through `wasi:cli/environment`.
 *
 * The native `providers-adapter` component (composed in for non-browser
 * builds) reads these from the process environment instead, but the
 * browser/jco transpile leaves `component:providers-adapter/providers` as a
 * plain host-satisfied import - see `wasm-web-shell`'s
 * `www/src/aws-providers.ts` for the equivalent in its own browser demo.
 */
const EMULATOR_PROVIDERS = {
	provideCredentials: () => ({ accessKeyId: 'test', secretAccessKey: 'test' }),
	provideRegion: (region: string | undefined) => region ?? 'us-east-1'
};

/**
 * Runs the AWS CLI as a wasip2 component through
 * `@vscode/wasm-wasi/v2`'s generic Preview 2 runner.
 *
 * Unlike the CDK component (one export per subcommand), each AWS service
 * is its own component implementing the standard `wasi:cli/command` world -
 * a single `run.run()` export that parses `argv` itself via `clap`, the
 * same shape Webshell's busybox-style coreutils component uses. There is no
 * component for the top-level `aws` invocation itself (`--help`/`--version`/
 * bare `aws`), so those are handled directly instead of loading a component -
 * see wasm-web-shell's `www/src/aws-command.ts` for the equivalent in its
 * own browser demo.
 */
export class AwsCliTool {

	private readonly context: ExtensionContext;
	private readonly emulator: AwsEmulatorApi;
	private readonly components = new Map<string, Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCliExports>>>();

	constructor(context: ExtensionContext, emulator: AwsEmulatorApi) {
		this.context = context;
		this.emulator = emulator;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('aws', async (_command, args, _cwd, stdio) => {
			return this.execute(args, stdio);
		});
	}

	private getComponent(dir: string): Promise<Preview2ComponentFactory<Record<string, unknown>, AwsCliExports>> {
		let component = this.components.get(dir);
		if (component === undefined) {
			const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'aws-cli-wasip2', dir, 'aws.js');
			// A template, not a literal. This avoids tsc requiring the
			// generated module (gitignored, built on demand - see
			// bin/build-aws-cli-wasip2.sh) to exist just to typecheck this file.
			component = import(`${uri.toString()}`);
			this.components.set(dir, component);
		}
		return component;
	}

	private getCoreModuleLoader(dir: string): CoreModuleLoader {
		const extensionUri = this.context.extensionUri;
		// This playground extension only ever runs under @vscode/test-web
		// (no desktop target), so there's no need for webshell's RAL
		// abstraction here - streaming compile from a fetch is always right.
		// Every service's core module is named identically, so the fetch
		// must stay anchored to this service's own directory.
		// A `.gz`-suffixed name is jco's own signal that it compressed this
		// particular core module (`core_compression_cutoff`) -
		// `CoreModuleLoader`'s signature never changes, so a build that never
		// crosses the cutoff never sees one. This component's own build
		// (wasm-web-shell's build.rs, not this repo's tools/transpile) does
		// not set that cutoff yet, so this branch is currently unreachable in
		// practice - kept here so enabling it there needs no change here too.
		return async (name: string) => {
			const url = Uri.joinPath(extensionUri, 'wasm', 'aws-cli-wasip2', dir, name).toString();
			if (!name.endsWith('.gz')) {
				return WebAssembly.compileStreaming(fetch(url));
			}
			const response = await fetch(url);
			const decompressed = new globalThis.Response(response.body!.pipeThrough(new DecompressionStream('gzip')), {
				headers: { 'Content-Type': 'application/wasm' }
			});
			return WebAssembly.compileStreaming(decompressed);
		};
	}

	private async execute(args: string[], stdio: Stdio): Promise<number> {
		const service = args[0];

		if (service === undefined || service === 'help' || service === '--help' || service === '-h') {
			writeTo(stdio, 'out')(new TextEncoder().encode(`${topLevelHelp()}\n`));
			return 0;
		}
		if (service === '--version' || service === '-V') {
			writeTo(stdio, 'out')(new TextEncoder().encode(`${AWS_CLI_VERSION}\n`));
			return 0;
		}

		const dir = service === 's3api' ? 's3' : service;
		if (!SERVICES.has(dir)) {
			writeTo(stdio, 'err')(new TextEncoder().encode(`Unknown or missing AWS service: ${service}; expected one of: ${[...SERVICES].join(', ')}\n`));
			return 1;
		}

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

		const component = await this.getComponent(dir);
		await this.emulator.loadEmulator();
		return wasm2.preview3.runPreview2Component(
			component,
			this.getCoreModuleLoader(dir),
			async () => {
				const scope = await wasm2.preview3.createPreview2ImportScope({
					cli: {
						arguments: [PROGRAM_NAME, ...args],
						environment: { AWS_ENDPOINT_URL: this.emulator.EMULATOR_ENDPOINT },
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
						'component:providers-adapter/providers': EMULATOR_PROVIDERS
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
