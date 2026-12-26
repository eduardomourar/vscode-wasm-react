import { writeTo } from '@vscode/webshell/stdio';
const USAGE = [
    'Usage: curl [-X METHOD] [-H HEADER]... [-d DATA] [-i] URL',
    '',
    'A plain-JavaScript mock of curl: issues a `fetch` request against URL,',
    'routed through the AWS emulator backend once it is loaded.',
    ''
].join('\n');
/**
 * Strips ONE matching pair of leading/trailing quote characters (`'` or `"`) off `token`,
 * when both ends carry the SAME one.
 *
 * `@vscode/webshell`'s own word-splitting never removes a quote character at all - it is
 * neither grouping-aware (an argument's own internal space still ends it, whichever quote
 * style wrapped it) nor quote-stripping (the quote characters reach this tool as ordinary
 * text, glued onto whichever token they were adjacent to). So a caller who DOES wrap a
 * single-token argument in quotes - out of habit, since real `curl` wants that for almost
 * everything - hands this tool a token with a stray quote character at each end instead of
 * the value alone; `-H "content-type:application/json"` is exactly this case; real `curl`
 * would see `content-type:application/json`, this tool otherwise sees
 * `"content-type:application/json"`, whose leading `"` makes `content-type` (not even a
 * valid HTTP header name on its own) read as `"content-type` instead - an invalid one,
 * which is what a browser's own `Headers`/`Request` constructor then refuses outright
 * (`Failed to construct 'Request': Invalid name`). This does NOT fix quoting a value that
 * itself carries a space: that one still needs grouping that `@vscode/webshell` never does
 * at all, so the one actual fix for THAT case is not quoting it, not quoting it correctly.
 */
function stripQuotes(token) {
    const first = token.at(0);
    const last = token.at(-1);
    if (token.length >= 2 && (first === "'" || first === '"') && first === last) {
        return token.slice(1, -1);
    }
    return token;
}
function parseArgs(args) {
    const headers = [];
    let method;
    let data;
    let includeHeaders = false;
    let url;
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg === '-X' || arg === '--request') {
            method = stripQuotes(args[++i]);
        }
        else if (arg === '-H' || arg === '--header') {
            const header = args[++i];
            const stripped = header === undefined ? undefined : stripQuotes(header);
            const separator = stripped?.indexOf(':') ?? -1;
            if (stripped !== undefined && separator > 0) {
                headers.push([stripped.slice(0, separator).trim(), stripped.slice(separator + 1).trim()]);
            }
        }
        else if (arg === '-d' || arg === '--data') {
            data = stripQuotes(args[++i]);
        }
        else if (arg === '-i' || arg === '--include') {
            includeHeaders = true;
        }
        else if (!arg.startsWith('-')) {
            // FIRST one only: a shell that fails to group a quoted argument carrying its
            // own space (`@vscode/webshell`'s word-splitting does not honour single
            // quotes) hands this loop a STRAY extra token from the middle of what was
            // meant to be one `-H` value - keeping it instead of the real URL already
            // captured would silently send the wrong request rather than fail loudly.
            url ??= stripQuotes(arg);
        }
    }
    if (url === undefined) {
        throw new Error('no URL specified');
    }
    return { url, method, headers, data, includeHeaders };
}
const EXECUTE_API_HOST = /^([a-z0-9]+)\.execute-api\.[a-z0-9-]+\.amazonaws\.com(\.cn)?$/;
/**
 * A deployed REST API's real invoke URL encodes its id and region in the
 * `execute-api` subdomain - a host that only resolves against real AWS, not
 * this emulator. `aws-emulator`'s apigateway service serves every api's data
 * plane behind the `/_aws/execute-api/{id}/{stage}/{path}` reserved prefix
 * instead - AWS's own convention for reaching `execute-api` through a
 * different host (see its `announced_address.rs`), not a `curl-mock`
 * invention. The target host is `apigateway.local.invalid`: a REST API
 * provisioned the normal way (through OpenTofu's signed AWS calls) is now
 * created on that standalone component's own engine (see `emulator.ts`'s
 * `SERVICES_IN_CLOUDFORMATION_COMPONENT`, which no longer groups `apigateway`
 * or `lambda` into the CloudFormation-bundled component for exactly this
 * reason), and that component's own `build_router` already carries a
 * `SiblingDispatch` external-dispatch fallback for an `AWS_PROXY`
 * integration's invoke to reach `lambda.local.invalid` in turn - the same
 * mechanism `embedded-iam`/`embedded-secretsmanager` already use for a
 * synchronous cross-component call from inside their own export. The browser
 * bridge's front door (`emulator.local.invalid`) only ever dispatches a
 * *signed* SigV4 request by its Authorization header, so an unsigned invoke
 * there is rejected before any path is even read - this goes straight to the
 * component host instead.
 *
 * This used to target `cloudformation.local.invalid`, which crashed the WASM
 * component outright (a `wasm \`unreachable\` instruction executed` trap) on
 * any invoke of a Lambda-backed stage - see aws-emulator's
 * `issues/things-that-do-not-work/
 * 20261212T152222Z-apigateway-invoke-wasm-trap-on-unsigned-browser-execute-api-call.md`.
 * The trap itself (a bare `tokio::time::timeout` call with no Tokio runtime
 * entered on that component's own, runtime-less entry point) is fixed on the
 * `aws-emulator` side; this rewrite additionally moves data-plane traffic off
 * that bundle entirely, onto the api's own service component, matching real
 * AWS's control/data-plane separation instead of depending on CloudFormation's
 * bundle for state it was never conceptually part of.
 */
function rewriteExecuteApiUrl(url) {
    const parsed = new URL(url);
    const match = EXECUTE_API_HOST.exec(parsed.hostname);
    if (match === null) {
        return url;
    }
    const [, apiId] = match;
    const path = parsed.pathname.replace(/^\/+/, '');
    return `https://apigateway.local.invalid/_aws/execute-api/${apiId}/${path}${parsed.search}`;
}
// Real AWS CONTROL-plane hosts: `{service}.{region}.amazonaws.com` (most services) or
// `{service}.amazonaws.com` (the few global ones - IAM, STS's own partition default, and
// so on). `{service}` here is the HOSTNAME's own endpoint prefix, which is not always the
// same string as a service's SigV4 signing name (that's what a request's own
// `Authorization` header carries, and what `external-dispatch-bridge.js`'s
// `authorityForSignedRequest` reads) - but for most services they coincide, and for the
// handful of recognized local authorities, there's only one name this tool's own
// `AUTHORITY_BY_SERVICE` has to agree with.
const AWS_CONTROL_HOST = /^([a-z0-9-]+)\.(?:[a-z0-9-]+\.)?amazonaws\.com$/;
// Keep in sync with `core/embedded-console/web/external-dispatch-bridge.js`'s own
// `AUTHORITY_BY_SERVICE` keys: every endpoint prefix a standalone `embedded-*` component
// answers behind the browser's fetch patch. Not every entry there is a hostname's own
// hostname-prefix spelling, so this is the list that IS - the ones a real AWS SDK or a
// hand-typed `curl` would actually address this way.
const AUTHORITY_LABEL_BY_SERVICE_HOST = new Map(Object.entries({
    'acm': 'acm',
    'apigateway': 'apigateway',
    'appconfig': 'appconfig',
    'application-autoscaling': 'applicationautoscaling',
    'athena': 'athena',
    'cloudformation': 'cloudformation',
    'cloudfront': 'cloudfront',
    'cloudtrail': 'cloudtrail',
    'codebuild': 'codebuild',
    'cognito-idp': 'cognitoidentityprovider',
    'config': 'config',
    'dsql': 'dsql',
    'dynamodb': 'dynamodb',
    'ec2': 'ec2',
    'ecr': 'ecr',
    'ecs': 'ecs',
    'eks': 'eks',
    'elasticache': 'elasticache',
    'elasticfilesystem': 'efs',
    'elasticloadbalancing': 'elasticloadbalancingv2',
    'es': 'opensearch',
    'events': 'eventbridge',
    'glacier': 'glacier',
    'iam': 'iam',
    'kinesis': 'kinesis',
    'kms': 'kms',
    'lambda': 'lambda',
    'logs': 'cloudwatchlogs',
    'monitoring': 'cloudwatch',
    'payment-cryptography': 'paymentcryptography',
    'rds': 'rds',
    'redshift': 'redshift',
    'route53': 'route53',
    's3': 's3',
    'sagemaker': 'sagemaker',
    'scheduler': 'scheduler',
    'secretsmanager': 'secretsmanager',
    'ses': 'ses',
    'sns': 'sns',
    'sqs': 'sqs',
    'ssm': 'ssm',
    'states': 'sfn',
    'sts': 'sts',
    'xray': 'xray'
}));
/**
 * ANY recognized service's CONTROL plane host - `{service}.{region}.amazonaws.com` or
 * `{service}.amazonaws.com` - rewritten to `{service}.local.invalid` unchanged otherwise
 * (same path, method and body), so an operation `aws-cli-wasip2` has not implemented yet
 * (`TestInvokeMethod` was the first of these, API Gateway's own control plane; this
 * generalizes that same rewrite to every other service's control plane too) can still be
 * called directly with a hand-typed `curl`: `aws-emulator`'s own `authentication_enabled()`
 * is off by default, so no `Authorization` header or SigV4 signature is needed to reach it
 * this way, unlike [`rewriteExecuteApiUrl`]'s DATA plane rewrite, which answers a request
 * that carries none at all.
 *
 * A service this list does not name is left unrewritten (and so reaches the real network,
 * 404ing exactly as it did before this existed) rather than guessed at: an unsigned `curl`
 * to a host this tool invented would be a worse failure to debug than today's "wrong URL"
 * one, with no `Authorization` header for `external-dispatch-bridge.js`'s own
 * `authorityForSignedRequest` to fall back to either.
 */
function rewriteAwsControlUrl(url) {
    const parsed = new URL(url);
    const match = AWS_CONTROL_HOST.exec(parsed.hostname);
    const label = match === null ? undefined : AUTHORITY_LABEL_BY_SERVICE_HOST.get(match[1]);
    if (label === undefined) {
        return url;
    }
    parsed.hostname = `${label}.local.invalid`;
    return parsed.toString();
}
export class CurlTool {
    contributeHandlers(target) {
        target.registerCommandHandler('curl', async (_command, args, _cwd, stdio) => {
            return this.execute(args, stdio);
        });
    }
    async execute(args, stdio) {
        const out = writeTo(stdio, 'out');
        const err = writeTo(stdio, 'err');
        const encoder = new TextEncoder();
        if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
            out(encoder.encode(USAGE));
            return 0;
        }
        let parsed;
        try {
            parsed = parseArgs(args);
        }
        catch (error) {
            err(encoder.encode(`curl: ${error instanceof Error ? error.message : String(error)}\n${USAGE}`));
            return 1;
        }
        let url;
        try {
            url = rewriteAwsControlUrl(rewriteExecuteApiUrl(parsed.url));
        }
        catch (error) {
            // `new URL(...)` inside either rewrite is the one place a malformed argument
            // surfaces as a bare, unhelpful "Invalid URL" - most often a non-ASCII character
            // (a smart quote, an en dash standing in for a hyphen) a copy-paste substituted
            // into what looked like an ordinary URL on screen. Echoing the exact bytes typed
            // is how a caller finds the ONE character responsible, which the error text alone
            // never names.
            err(encoder.encode(`curl: ${error instanceof Error ? error.message : String(error)}\n` +
                `curl: the URL argument, as received: ${JSON.stringify(parsed.url)}\n` +
                `curl: its character codes: ${[...parsed.url].map((ch) => ch.codePointAt(0)).join(' ')}\n`));
            return 1;
        }
        try {
            const response = await fetch(url, {
                method: parsed.method ?? (parsed.data === undefined ? 'GET' : 'POST'),
                headers: parsed.headers,
                body: parsed.data
            });
            const body = await response.text();
            if (parsed.includeHeaders) {
                const statusLine = `HTTP/1.1 ${response.status} ${response.statusText}\n`;
                let headerLines = '';
                response.headers.forEach((value, name) => {
                    headerLines += `${name}: ${value}\n`;
                });
                out(encoder.encode(`${statusLine}${headerLines}\n`));
            }
            out(encoder.encode(body));
            if (!body.endsWith('\n')) {
                out(encoder.encode('\n'));
            }
            return response.ok ? 0 : 22;
        }
        catch (error) {
            err(encoder.encode(`curl: ${error instanceof Error ? error.message : String(error)}\n`));
            return 1;
        }
    }
}
//# sourceMappingURL=curlTool.js.map