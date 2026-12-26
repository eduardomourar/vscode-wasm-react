// Secrets Manager, KMS, STS, IAM, CloudWatch, CodeBuild and Cognito are each
// their own compiled wasm component (`core/embedded-{secretsmanager,kms,...}`),
// the same split as before, for the size reasons `.agents/05-...md`
// describes. Every console bundle's AWS SDK client is pointed at one shared
// synthetic authority, `emulator.local.invalid` — the single front door
// `.agents/13-...md` asked for — but unlike an earlier version of this file,
// that authority is answered HERE, in this patch, by inspecting the SigV4
// credential scope in the request's own `Authorization` header and calling
// whichever real component's authority claims that service name directly.
//
// `core/embedded-router` did this same dispatch in Rust instead, as its own
// wasm component: a wasi:http SERVER that, to answer a request, made an
// outgoing CLIENT call to the real target component. That's a nested async
// wasm call — a server's own handler making another outgoing call while
// still answering the first — and it reproducibly traps
// (`wasm trap: cannot enter component instance`, a wit-bindgen JSPI
// assertion failure) on every call that needs it, the same documented
// limitation that already made `embedded-console-service`'s relay dead code
// earlier in this project's history. Doing the dispatch here instead avoids
// it entirely: every component this patch calls still only ever answers a
// SINGLE, un-nested incoming request, since the browser — not another wasm
// component — is the one deciding where each request goes.
//
// None of this is a real network peer: every component still only exports
// `wasi:http/handler@0.3.0`, so `globalThis.fetch` is patched to route a
// call to any of their synthetic authorities into a `P3InMemoryHttpClient`
// instead of the network.
//
// The `globalThis.fetch` assignment below is the FIRST thing this module
// does, synchronously, before importing anything else. Every wasm component
// handler is loaded lazily, inside the fetch patch itself, via dynamic
// `import()`. This isn't just about not paying for a component a page never
// opens — it's required for correctness here: several jco-transpiled
// component modules perform `WebAssembly.instantiate`-driven top-level async
// work, and importing them eagerly at this module's own top level would
// make evaluating THIS module asynchronous too. The very next
// `<script type="module">` tag on a page using this bridge can begin firing
// `fetch()` calls before an async top level like that resolves — module
// execution order across sibling `<script>` tags only guarantees each
// script's synchronous top-level code runs in order, not that an awaited
// import chain finishes first. A page that fires its first API call before
// the patch is installed falls straight through to the real network and
// 404s against the static file server, which looks identical to the patch
// never having run at all.

import type { Handler } from './p3-in-memory-http';

// (SigV4 signing name, synthetic authority of the component that answers
// it). The signing name is a fixed property of each service's AWS SDK
// client (its default `signingName`), not something a caller configures, so
// this table only needs to grow when a new service's `embedded-*` component
// is added behind the front door. Mirrors
// `core/embedded-router/src/wasi_http.rs`'s own table — that Rust component
// is no longer wired into any live request path (see the header comment
// above), but its source stays as the authoritative reference for this
// mapping and for why the dispatch moved here.
const AUTHORITY_BY_SERVICE: Record<string, string> = {
	acm: 'acm.local.invalid',
	apigateway: 'apigateway.local.invalid',
	appconfig: 'appconfig.local.invalid',
	'application-autoscaling': 'applicationautoscaling.local.invalid',
	athena: 'athena.local.invalid',
	cloudformation: 'cloudformation.local.invalid',
	cloudfront: 'cloudfront.local.invalid',
	cloudtrail: 'cloudtrail.local.invalid',
	codebuild: 'codebuild.local.invalid',
	'cognito-idp': 'cognitoidentityprovider.local.invalid',
	config: 'config.local.invalid',
	dsql: 'dsql.local.invalid',
	dynamodb: 'dynamodb.local.invalid',
	ec2: 'ec2.local.invalid',
	ecr: 'ecr.local.invalid',
	ecs: 'ecs.local.invalid',
	eks: 'eks.local.invalid',
	elasticache: 'elasticache.local.invalid',
	elasticfilesystem: 'efs.local.invalid',
	elasticloadbalancing: 'elasticloadbalancingv2.local.invalid',
	es: 'opensearch.local.invalid',
	events: 'eventbridge.local.invalid',
	glacier: 'glacier.local.invalid',
	iam: 'iam.local.invalid',
	kinesis: 'kinesis.local.invalid',
	kms: 'kms.local.invalid',
	lambda: 'lambda.local.invalid',
	logs: 'cloudwatchlogs.local.invalid',
	monitoring: 'cloudwatch.local.invalid',
	'payment-cryptography': 'paymentcryptography.local.invalid',
	rds: 'rds.local.invalid',
	redshift: 'redshift.local.invalid',
	route53: 'route53.local.invalid',
	s3: 's3.local.invalid',
	sagemaker: 'sagemaker.local.invalid',
	scheduler: 'scheduler.local.invalid',
	secretsmanager: 'secretsmanager.local.invalid',
	ses: 'ses.local.invalid',
	sns: 'sns.local.invalid',
	sqs: 'sqs.local.invalid',
	ssm: 'ssm.local.invalid',
	states: 'sfn.local.invalid',
	sts: 'sts.local.invalid',
	xray: 'xray.local.invalid',
};

// `core/embedded-console/src/sibling.rs`'s `SiblingDispatch` — the `ExternalDispatch`
// every `embedded-*` component's own `MultiServiceRouter` falls back to, including for
// an in-process `ctx.callback()` a handler makes itself (CloudFormation calling SSM or
// ECR while provisioning a resource, for one) — targets a REAL loopback `127.0.0.1:<port>`
// authority, one port per service, matching a one-native-process-per-service topology.
// Nothing listens on any of these ports in THIS (browser, one page, no native process)
// topology, so a call through it reaches here as a same-origin `http://127.0.0.1:<port>/...`
// fetch instead of one of the `.local.invalid` authorities below — answered the same way
// once resolved back to one. Mirrors `sibling.rs`'s own `AUTHORITY_BY_SERVICE` ports; keep
// both in sync.
const LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT: Record<number, string> = {
	9401: AUTHORITY_BY_SERVICE.secretsmanager,
	9402: AUTHORITY_BY_SERVICE.kms,
	9403: AUTHORITY_BY_SERVICE.sts,
	9404: AUTHORITY_BY_SERVICE.iam,
	9405: AUTHORITY_BY_SERVICE.monitoring,
	9406: AUTHORITY_BY_SERVICE.codebuild,
	9407: AUTHORITY_BY_SERVICE['cognito-idp'],
	9408: AUTHORITY_BY_SERVICE.dsql,
	9409: AUTHORITY_BY_SERVICE['payment-cryptography'],
	9410: AUTHORITY_BY_SERVICE.ecr,
	9411: AUTHORITY_BY_SERVICE.sqs,
	9412: AUTHORITY_BY_SERVICE.xray,
	9413: AUTHORITY_BY_SERVICE.kinesis,
	9414: AUTHORITY_BY_SERVICE.sns,
	9415: AUTHORITY_BY_SERVICE.acm,
	9416: AUTHORITY_BY_SERVICE.route53,
	9417: AUTHORITY_BY_SERVICE.cloudfront,
	9418: AUTHORITY_BY_SERVICE.s3,
	9419: AUTHORITY_BY_SERVICE.ses,
	9420: AUTHORITY_BY_SERVICE.logs,
	9421: AUTHORITY_BY_SERVICE.es,
	9422: AUTHORITY_BY_SERVICE.eks,
	9423: AUTHORITY_BY_SERVICE.elasticloadbalancing,
	9424: AUTHORITY_BY_SERVICE.dynamodb,
	9425: AUTHORITY_BY_SERVICE.apigateway,
	9426: AUTHORITY_BY_SERVICE.ec2,
	9427: AUTHORITY_BY_SERVICE.lambda,
	9428: AUTHORITY_BY_SERVICE.states,
	9429: AUTHORITY_BY_SERVICE.events,
	9430: AUTHORITY_BY_SERVICE['application-autoscaling'],
	9431: AUTHORITY_BY_SERVICE.cloudformation,
	9432: AUTHORITY_BY_SERVICE.ssm,
	9433: AUTHORITY_BY_SERVICE.ecs,
	9434: AUTHORITY_BY_SERVICE.scheduler,
	9435: AUTHORITY_BY_SERVICE.appconfig,
	9436: AUTHORITY_BY_SERVICE.athena,
	9437: AUTHORITY_BY_SERVICE.sagemaker,
	9438: AUTHORITY_BY_SERVICE.rds,
	9439: AUTHORITY_BY_SERVICE.elasticache,
	9440: AUTHORITY_BY_SERVICE.cloudtrail,
	9441: AUTHORITY_BY_SERVICE.config,
	9442: AUTHORITY_BY_SERVICE.elasticfilesystem,
	9443: AUTHORITY_BY_SERVICE.glacier,
	9444: AUTHORITY_BY_SERVICE.redshift,
	// Not keyed through `AUTHORITY_BY_SERVICE`: S3 Control signs as the same `s3` name
	// Amazon S3 does, so a real `aws-sdk-s3control` call's SigV4 scope already resolves
	// to `AUTHORITY_BY_SERVICE.s3` (the merged `embedded-s3` component, which mounts S3
	// Control alongside Amazon S3 — see that crate's own `lib.rs`). This standalone
	// component's own port maps straight to its own, separate synthetic authority
	// instead, for a caller that addresses it directly rather than through a signed call.
	9445: 's3control.local.invalid',
};

type AuthorityModule = { handler: Handler };

const AUTHORITY_MODULES: Record<string, () => Promise<AuthorityModule>> = {
	'acm.local.invalid': () => import('./emulator-acm/aws_emulator_embedded_acm.js'),
	'apigateway.local.invalid': () => import('./emulator-apigateway/aws_emulator_embedded_apigateway.js'),
	'appconfig.local.invalid': () => import('./emulator-appconfig/aws_emulator_embedded_appconfig.js'),
	'applicationautoscaling.local.invalid': () =>
		import('./emulator-applicationautoscaling/aws_emulator_embedded_applicationautoscaling.js'),
	'athena.local.invalid': () => import('./emulator-athena/aws_emulator_embedded_athena.js'),
	'cloudformation.local.invalid': () =>
		import('./emulator-cloudformation/aws_emulator_embedded_cloudformation.js'),
	'cloudfront.local.invalid': () => import('./emulator-cloudfront/aws_emulator_embedded_cloudfront.js'),
	'cloudtrail.local.invalid': () => import('./emulator-cloudtrail/aws_emulator_embedded_cloudtrail.js'),
	'cloudwatch.local.invalid': () => import('./emulator-cloudwatch/aws_emulator_embedded_cloudwatch.js'),
	'cloudwatchlogs.local.invalid': () => import('./emulator-cloudwatchlogs/aws_emulator_embedded_cloudwatchlogs.js'),
	'codebuild.local.invalid': () => import('./emulator-codebuild/aws_emulator_embedded_codebuild.js'),
	'cognitoidentityprovider.local.invalid': () =>
		import('./emulator-cognitoidentityprovider/aws_emulator_embedded_cognitoidentityprovider.js'),
	'config.local.invalid': () => import('./emulator-config/aws_emulator_embedded_config.js'),
	'dsql.local.invalid': () => import('./emulator-dsql/aws_emulator_embedded_dsql.js'),
	'dynamodb.local.invalid': () => import('./emulator-dynamodb/aws_emulator_embedded_dynamodb.js'),
	'ec2.local.invalid': () => import('./emulator-ec2/aws_emulator_embedded_ec2.js'),
	'ecr.local.invalid': () => import('./emulator-ecr/aws_emulator_embedded_ecr.js'),
	'ecs.local.invalid': () => import('./emulator-ecs/aws_emulator_embedded_ecs.js'),
	'efs.local.invalid': () => import('./emulator-efs/aws_emulator_embedded_efs.js'),
	'eks.local.invalid': () => import('./emulator-eks/aws_emulator_embedded_eks.js'),
	'elasticache.local.invalid': () => import('./emulator-elasticache/aws_emulator_embedded_elasticache.js'),
	'elasticloadbalancingv2.local.invalid': () =>
		import('./emulator-elasticloadbalancingv2/aws_emulator_embedded_elasticloadbalancingv2.js'),
	'eventbridge.local.invalid': () => import('./emulator-eventbridge/aws_emulator_embedded_eventbridge.js'),
	'glacier.local.invalid': () => import('./emulator-glacier/aws_emulator_embedded_glacier.js'),
	'iam.local.invalid': () => import('./emulator-iam/aws_emulator_embedded_iam.js'),
	'kinesis.local.invalid': () => import('./emulator-kinesis/aws_emulator_embedded_kinesis.js'),
	'kms.local.invalid': () => import('./emulator-kms/aws_emulator_embedded_kms.js'),
	'lambda.local.invalid': () => import('./emulator-lambda/aws_emulator_embedded_lambda.js'),
	'opensearch.local.invalid': () => import('./emulator-opensearch/aws_emulator_embedded_opensearch.js'),
	'paymentcryptography.local.invalid': () =>
		import('./emulator-paymentcryptography/aws_emulator_embedded_paymentcryptography.js'),
	'rds.local.invalid': () => import('./emulator-rds/aws_emulator_embedded_rds.js'),
	'redshift.local.invalid': () => import('./emulator-redshift/aws_emulator_embedded_redshift.js'),
	'route53.local.invalid': () => import('./emulator-route53/aws_emulator_embedded_route53.js'),
	's3.local.invalid': () => import('./emulator-s3/aws_emulator_embedded_s3.js'),
	's3control.local.invalid': () => import('./emulator-s3control/aws_emulator_embedded_s3control.js'),
	'sagemaker.local.invalid': () => import('./emulator-sagemaker/aws_emulator_embedded_sagemaker.js'),
	'scheduler.local.invalid': () => import('./emulator-scheduler/aws_emulator_embedded_scheduler.js'),
	'secretsmanager.local.invalid': () => import('./emulator-secretsmanager/aws_emulator_embedded_secretsmanager.js'),
	'ses.local.invalid': () => import('./emulator-ses/aws_emulator_embedded_ses.js'),
	'sfn.local.invalid': () => import('./emulator-sfn/aws_emulator_embedded_sfn.js'),
	'sns.local.invalid': () => import('./emulator-sns/aws_emulator_embedded_sns.js'),
	'sqs.local.invalid': () => import('./emulator-sqs/aws_emulator_embedded_sqs.js'),
	'ssm.local.invalid': () => import('./emulator-ssm/aws_emulator_embedded_ssm.js'),
	'sts.local.invalid': () => import('./emulator-sts/aws_emulator_embedded_sts.js'),
	'xray.local.invalid': () => import('./emulator-xray/aws_emulator_embedded_xray.js'),
};

const clientsByAuthority = new Map<string, import('./p3-in-memory-http').P3InMemoryHttpClient>();

async function clientFor(authority: string) {
	let client = clientsByAuthority.get(authority);
	if (!client) {
		const [{ P3InMemoryHttpClient }, { handler }] = await Promise.all([
			import('./p3-in-memory-http.js'),
			AUTHORITY_MODULES[authority](),
		]);
		client = new P3InMemoryHttpClient(handler);
		clientsByAuthority.set(authority, client);
	}
	return client;
}

// Two calls into the SAME wasm component instance, in flight at once, trap
// (`wasm trap: wasm \`unreachable\` instruction executed` — confirmed by
// direct testing, not from any single call's own content). Two DIFFERENT
// components tolerate concurrency fine; it's specifically the same instance
// that doesn't. React Query alone routinely fires several requests to the
// same authority at once (a status poll racing a resource list, for
// instance), so this serializes calls PER AUTHORITY — a call to a
// authority with nothing currently in flight runs immediately; the next
// call to that SAME authority waits for it, whatever authority some OTHER
// in-flight call is using.
const queueTailByAuthority = new Map<string, Promise<unknown>>();

function callAuthority(authority: string, request: Request): Promise<Response> {
	const previous = queueTailByAuthority.get(authority) ?? Promise.resolve();
	const next = previous
		.then(() => clientFor(authority))
		.then((client) => client.fetch(request))
		.then(async (response) => {
			// `fetch()` resolves once headers arrive; the body can still be streaming
			// out of the wasm side after that. Draining it fully here — before this
			// queue slot is considered done — is what actually keeps two calls into
			// the same component from overlapping; waiting on the `fetch()` promise
			// alone let the next queued call start while the previous one's wasm
			// instance was still mid-response, hitting the exact same trap this
			// queue exists to prevent.
			const body = await response.arrayBuffer();
			// A null-body status (204/205/304) throws if `Response` is given a body at
			// all, even a zero-length one: the constructor checks for `null`/`undefined`,
			// not length.
			const isNullBodyStatus = response.status === 204 || response.status === 205 || response.status === 304;
			return new Response(isNullBodyStatus ? null : body, { status: response.status, statusText: response.statusText, headers: response.headers });
		});
	queueTailByAuthority.set(
		authority,
		next.catch(() => {}),
	);
	return next;
}

// `embedded-cloudformation`'s own router mounts BOTH API Gateway v1 and v2 on the SAME
// engine CloudFormation's own `ctx.callback()` provisioning used to create a stack's API
// in the first place — so trying it FIRST for a real `execute-api` request answers from
// the api's actual, complete resource tree/stages/integrations, for a CDK-deployed api of
// EITHER version, with no cross-engine caching risk at all (unlike the standalone
// `embedded-apigateway` component's own `GetRestApi`/`GetRestApis` shared-store fix,
// which is deliberately narrowed to existence alone — a resource policy, an authorizer, a
// usage plan's metering are all state a partial mirror could get subtly wrong, which here
// would mean silently admitting or refusing a request incorrectly, not just a 404).
//
// `embedded-cloudformation`'s own router answers 404 `UnknownService` (not bare 404 — see
// `vendor/smithy-server-runtime/src/multi_service_router.rs`'s own `build_unknown_service_
// response`) for an api id NEITHER of its two mounted services claims: an api created by a
// DIRECT `CreateRestApi` call against the standalone v1 component instead of through
// CloudFormation. That specific, narrower case is what the fallback below is for — v2 has
// no standalone component in this browser topology at all, so a v2 api not deployed
// through CloudFormation is not invokable here, a known, documented gap, not silently
// swallowed.
async function invokeExecuteApi(request: Request): Promise<Response> {
	const retry = request.clone();
	const fromCloudFormation = await callAuthority(AUTHORITY_BY_SERVICE.cloudformation, request);
	if (!(await isUnclaimedByRouter(fromCloudFormation))) {
		return fromCloudFormation;
	}
	return callAuthority(AUTHORITY_BY_SERVICE.apigateway, retry);
}

// Two DIFFERENT layers both answer "nothing here claims this," with two different
// shapes: `MultiServiceRouter`'s own "none of my registered services' `can_handle`
// matched" (404, `__type: "UnknownService"` — `vendor/smithy-server-runtime/src/
// multi_service_router.rs`'s own `unknown_service_response`), and — one layer further
// out — `embedded-cloudformation`'s own `SiblingDispatch` fallback, reached when NEITHER
// layer above claims it either (400, `__type: "UnknownOperationException"` —
// `core/embedded-console/src/sibling.rs`'s own `unknown_service_response`, confirmed by
// probing this exact request against a real deploy: CloudFormation's router answered
// the SECOND shape, not the first, for an api it had itself just created). Both mean
// the same thing to this caller — try the next authority — so both are recognized here.
async function isUnclaimedByRouter(response: Response): Promise<boolean> {
	if (response.status !== 404 && response.status !== 400) return false;
	try {
		const body = await response.clone().json();
		return body?.__type === 'UnknownService' || body?.__type === 'UnknownOperationException';
	} catch {
		return false;
	}
}

/// The real synthetic authority to answer `request`, read from the SigV4
/// credential scope in its `Authorization` header
/// (`AWS4-HMAC-SHA256 Credential=<key>/<date>/<region>/<service>/aws4_request, ...`)
/// — the one signal every signed AWS request carries regardless of wire
/// protocol. `null` if the header is missing, malformed, or names a service
/// with no component behind the front door.
function authorityForSignedRequest(request: Request): string | null {
	const header = request.headers.get('authorization');
	if (!header) return null;
	const afterCredential = header.split('Credential=')[1];
	if (!afterCredential) return null;
	const scope = afterCredential.split(/[,\s]/)[0];
	const service = scope.split('/')[3];
	return AUTHORITY_BY_SERVICE[service] ?? null;
}

const realFetch = globalThis.fetch.bind(globalThis);

globalThis.fetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
	const request = input instanceof Request ? input : new Request(input, init);
	const url = new URL(request.url);
	// S3 Control's own account-id addressing puts the id as the first label of the host
	// (`<account-id>.emulator.local.invalid`), never a bare `emulator.local.invalid` — so
	// the front door's own authority also has to match that form, not just the exact host
	// every other service resolves by SigV4 scope alone. It still signs as the same `s3`
	// name Amazon S3 itself does, so `authorityForSignedRequest` resolves it to the SAME
	// `s3.local.invalid` authority with no extra logic needed — `embedded-s3` mounts both
	// services on one shared engine (see its own `lib.rs`).
	if (url.hostname === 'emulator.local.invalid' || url.hostname.endsWith('.emulator.local.invalid')) {
		const authority = authorityForSignedRequest(request);
		if (authority) {
			return callAuthority(authority, request);
		}
		return Promise.resolve(
			new Response(
				JSON.stringify({
					__type: 'UnknownOperationException',
					message: 'no service behind this front door claims this request',
				}),
				{ status: 400, headers: { 'content-type': 'application/json' } },
			),
		);
	}
	if (Object.hasOwn(AUTHORITY_MODULES, url.hostname)) {
		return callAuthority(url.hostname, request);
	}
	// A virtual-hosted-style S3 request (`<bucket>.s3.local.invalid`) carries the bucket as
	// the first label of its host instead of the first segment of its path, so it never
	// matches `s3.local.invalid` exactly above. The request itself is forwarded unchanged —
	// its full virtual-hosted host reaches the component's own `wasi:http` request, where
	// `service.rs`'s `addressed_in_host` resolves the bucket from it — only the authority used
	// to pick WHICH component answers needs the suffix match.
	if (url.hostname.endsWith(`.${AUTHORITY_BY_SERVICE.s3}`)) {
		return callAuthority(AUTHORITY_BY_SERVICE.s3, request);
	}
	// A real `execute-api` data-plane request (`{api-id}.execute-api.{region}.amazonaws.com`,
	// the URL `CreateDeployment`/CDK's own stack outputs hand back) carries its api id as the
	// host's own first label — the same host-style addressing both `service-com-amazonaws-
	// apigateway-backplanecontrolservice/src/service/invoke.rs`'s (v1) and `...-apigatewayv2-
	// apigatewayv2/src/service/invoke.rs`'s (v2) own `resolve`/`claims_parts` already read
	// directly off this request's `Host` header. Forwarded unchanged, exactly like the S3
	// virtual-hosted rule above — only the authority used to pick WHICH component answers
	// needs the match.
	if (/^[^.]+\.execute-api(-fips)?\./.test(url.hostname)) {
		return invokeExecuteApi(request);
	}
	if (url.hostname === '127.0.0.1') {
		const authority = LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT[Number(url.port)];
		if (authority) {
			return callAuthority(authority, request);
		}
	}
	return realFetch(input, init);
};
