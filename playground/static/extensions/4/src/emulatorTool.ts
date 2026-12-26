import { ExtensionContext } from 'vscode';
import type { Stdio } from '@vscode/wasm-wasi/v1';
import type { HandlerTarget } from '@vscode/webshell/client';
import { writeTo } from '@vscode/webshell/stdio';
import { EMULATOR_ENDPOINT, loadEmulator } from './emulator';

const USAGE = [
	'Usage: emulator <command>',
	'',
	'Commands:',
	'  emulator stacks             List CloudFormation stacks and their status',
	'  emulator resources STACK    List the resources of a stack',
	'  emulator objects BUCKET     List the objects of an S3 bucket',
	''
].join('\n');

function scopeHeader(service: string): string {
	return `AWS4-HMAC-SHA256 Credential=test/20260101/us-east-1/${service}/aws4_request, SignedHeaders=host, Signature=0`;
}

function unescapeXml(value: string): string {
	return value
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, '\'')
		.replace(/&amp;/g, '&');
}

function rawTag(xml: string, name: string): string {
	const match = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`).exec(xml);
	return match === null ? '' : match[1];
}

function tag(xml: string, name: string): string {
	return unescapeXml(rawTag(xml, name));
}

function children(xml: string, listName: string, itemName: string): string[] {
	const list = rawTag(xml, listName);
	const items: string[] = [];
	const marker = new RegExp(`<(/?)${itemName}(?:\\s[^>]*)?>`, 'g');
	let depth = 0;
	let start = 0;
	for (const match of list.matchAll(marker)) {
		if (match[1] === '') {
			if (depth === 0) {
				start = match.index + match[0].length;
			}
			depth++;
		} else {
			depth--;
			if (depth === 0) {
				items.push(list.slice(start, match.index));
			}
		}
	}
	return items;
}

function table(rows: string[][]): string {
	const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
	return rows.map((row) => row.map((cell, column) => cell.padEnd(widths[column])).join('  ').trimEnd()).join('\n');
}

async function cloudFormation(action: string, parameters: Record<string, string> = {}): Promise<string> {
	const body = new URLSearchParams({ Action: action, Version: '2010-05-15', ...parameters });
	const response = await fetch(`${EMULATOR_ENDPOINT}/`, {
		method: 'POST',
		headers: { 'content-type': 'application/x-www-form-urlencoded', authorization: scopeHeader('cloudformation') },
		body: body.toString()
	});
	const text = await response.text();
	if (!response.ok) {
		throw new Error(tag(text, 'Message') || `${action} failed with status ${response.status}`);
	}
	return text;
}

async function listStacks(): Promise<string> {
	const xml = await cloudFormation('ListStacks');
	const rows = children(xml, 'StackSummaries', 'member').map((summary) => [tag(summary, 'StackName'), tag(summary, 'StackStatus'), tag(summary, 'CreationTime')]);
	return rows.length === 0 ? 'No stacks' : table([['STACK', 'STATUS', 'CREATED'], ...rows]);
}

async function listResources(stackName: string): Promise<string> {
	const xml = await cloudFormation('DescribeStackResources', { StackName: stackName });
	const rows = children(xml, 'StackResources', 'member').map((resource) => [
		tag(resource, 'LogicalResourceId'),
		tag(resource, 'ResourceType'),
		tag(resource, 'PhysicalResourceId'),
		tag(resource, 'ResourceStatus')
	]);
	return rows.length === 0 ? `No resources in stack ${stackName}` : table([['LOGICAL ID', 'TYPE', 'PHYSICAL ID', 'STATUS'], ...rows]);
}

async function listObjects(bucket: string): Promise<string> {
	const response = await fetch(`${EMULATOR_ENDPOINT}/${encodeURIComponent(bucket)}?list-type=2`, { headers: { authorization: scopeHeader('s3') } });
	const text = await response.text();
	if (!response.ok) {
		throw new Error(tag(text, 'Message') || `ListObjectsV2 failed with status ${response.status}`);
	}
	const rows = [...text.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)].map((match) => [tag(match[1], 'Key'), tag(match[1], 'Size'), tag(match[1], 'LastModified')]);
	return rows.length === 0 ? `No objects in bucket ${bucket}` : table([['KEY', 'SIZE', 'MODIFIED'], ...rows]);
}

export class EmulatorTool {
	private readonly context: ExtensionContext;

	constructor(context: ExtensionContext) {
		this.context = context;
	}

	public contributeHandlers(target: HandlerTarget): void {
		target.registerCommandHandler('emulator', async (_command, args, _cwd, stdio) => {
			return this.execute(args, stdio);
		});
	}

	private async execute(args: string[], stdio: Stdio): Promise<number> {
		const out = writeTo(stdio, 'out');
		const err = writeTo(stdio, 'err');
		const encoder = new TextEncoder();
		const [subcommand, argument] = args;
		try {
			if (subcommand === 'stacks') {
				await loadEmulator(this.context.extensionUri);
				out(encoder.encode(`${await listStacks()}\n`));
			} else if (subcommand === 'resources' && argument !== undefined) {
				await loadEmulator(this.context.extensionUri);
				out(encoder.encode(`${await listResources(argument)}\n`));
			} else if (subcommand === 'objects' && argument !== undefined) {
				await loadEmulator(this.context.extensionUri);
				out(encoder.encode(`${await listObjects(argument)}\n`));
			} else if (subcommand === undefined || subcommand === 'help' || subcommand === '--help' || subcommand === '-h') {
				out(encoder.encode(USAGE));
			} else {
				err(encoder.encode(`emulator: invalid arguments\n${USAGE}`));
				return 1;
			}
			return 0;
		} catch (error) {
			err(encoder.encode(`emulator: ${error instanceof Error ? error.message : String(error)}\n`));
			return 1;
		}
	}
}
