const AUTHORITY_BY_SERVICE = {
  acm: "acm.local.invalid",
  apigateway: "apigateway.local.invalid",
  appconfig: "appconfig.local.invalid",
  "application-autoscaling": "applicationautoscaling.local.invalid",
  athena: "athena.local.invalid",
  cloudformation: "cloudformation.local.invalid",
  cloudfront: "cloudfront.local.invalid",
  cloudtrail: "cloudtrail.local.invalid",
  codebuild: "codebuild.local.invalid",
  "cognito-idp": "cognitoidentityprovider.local.invalid",
  config: "config.local.invalid",
  dsql: "dsql.local.invalid",
  dynamodb: "dynamodb.local.invalid",
  ec2: "ec2.local.invalid",
  ecr: "ecr.local.invalid",
  ecs: "ecs.local.invalid",
  eks: "eks.local.invalid",
  elasticache: "elasticache.local.invalid",
  elasticfilesystem: "efs.local.invalid",
  elasticloadbalancing: "elasticloadbalancingv2.local.invalid",
  es: "opensearch.local.invalid",
  events: "eventbridge.local.invalid",
  glacier: "glacier.local.invalid",
  iam: "iam.local.invalid",
  kinesis: "kinesis.local.invalid",
  kms: "kms.local.invalid",
  lambda: "lambda.local.invalid",
  logs: "cloudwatchlogs.local.invalid",
  monitoring: "cloudwatch.local.invalid",
  "payment-cryptography": "paymentcryptography.local.invalid",
  rds: "rds.local.invalid",
  redshift: "redshift.local.invalid",
  route53: "route53.local.invalid",
  s3: "s3.local.invalid",
  sagemaker: "sagemaker.local.invalid",
  scheduler: "scheduler.local.invalid",
  secretsmanager: "secretsmanager.local.invalid",
  ses: "ses.local.invalid",
  sns: "sns.local.invalid",
  sqs: "sqs.local.invalid",
  ssm: "ssm.local.invalid",
  states: "sfn.local.invalid",
  sts: "sts.local.invalid",
  xray: "xray.local.invalid"
};
const LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT = {
  9401: AUTHORITY_BY_SERVICE.secretsmanager,
  9402: AUTHORITY_BY_SERVICE.kms,
  9403: AUTHORITY_BY_SERVICE.sts,
  9404: AUTHORITY_BY_SERVICE.iam,
  9405: AUTHORITY_BY_SERVICE.monitoring,
  9406: AUTHORITY_BY_SERVICE.codebuild,
  9407: AUTHORITY_BY_SERVICE["cognito-idp"],
  9408: AUTHORITY_BY_SERVICE.dsql,
  9409: AUTHORITY_BY_SERVICE["payment-cryptography"],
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
  9430: AUTHORITY_BY_SERVICE["application-autoscaling"],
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
  9445: "s3control.local.invalid"
};
const AUTHORITY_MODULES = {
  "acm.local.invalid": () => import("./emulator-acm/aws_emulator_embedded_acm.js"),
  "apigateway.local.invalid": () => import("./emulator-apigateway/aws_emulator_embedded_apigateway.js"),
  "appconfig.local.invalid": () => import("./emulator-appconfig/aws_emulator_embedded_appconfig.js"),
  "applicationautoscaling.local.invalid": () => import("./emulator-applicationautoscaling/aws_emulator_embedded_applicationautoscaling.js"),
  "athena.local.invalid": () => import("./emulator-athena/aws_emulator_embedded_athena.js"),
  "cloudformation.local.invalid": () => import("./emulator-cloudformation/aws_emulator_embedded_cloudformation.js"),
  "cloudfront.local.invalid": () => import("./emulator-cloudfront/aws_emulator_embedded_cloudfront.js"),
  "cloudtrail.local.invalid": () => import("./emulator-cloudtrail/aws_emulator_embedded_cloudtrail.js"),
  "cloudwatch.local.invalid": () => import("./emulator-cloudwatch/aws_emulator_embedded_cloudwatch.js"),
  "cloudwatchlogs.local.invalid": () => import("./emulator-cloudwatchlogs/aws_emulator_embedded_cloudwatchlogs.js"),
  "codebuild.local.invalid": () => import("./emulator-codebuild/aws_emulator_embedded_codebuild.js"),
  "cognitoidentityprovider.local.invalid": () => import("./emulator-cognitoidentityprovider/aws_emulator_embedded_cognitoidentityprovider.js"),
  "config.local.invalid": () => import("./emulator-config/aws_emulator_embedded_config.js"),
  "dsql.local.invalid": () => import("./emulator-dsql/aws_emulator_embedded_dsql.js"),
  "dynamodb.local.invalid": () => import("./emulator-dynamodb/aws_emulator_embedded_dynamodb.js"),
  "ec2.local.invalid": () => import("./emulator-ec2/aws_emulator_embedded_ec2.js"),
  "ecr.local.invalid": () => import("./emulator-ecr/aws_emulator_embedded_ecr.js"),
  "ecs.local.invalid": () => import("./emulator-ecs/aws_emulator_embedded_ecs.js"),
  "efs.local.invalid": () => import("./emulator-efs/aws_emulator_embedded_efs.js"),
  "eks.local.invalid": () => import("./emulator-eks/aws_emulator_embedded_eks.js"),
  "elasticache.local.invalid": () => import("./emulator-elasticache/aws_emulator_embedded_elasticache.js"),
  "elasticloadbalancingv2.local.invalid": () => import("./emulator-elasticloadbalancingv2/aws_emulator_embedded_elasticloadbalancingv2.js"),
  "eventbridge.local.invalid": () => import("./emulator-eventbridge/aws_emulator_embedded_eventbridge.js"),
  "glacier.local.invalid": () => import("./emulator-glacier/aws_emulator_embedded_glacier.js"),
  "iam.local.invalid": () => import("./emulator-iam/aws_emulator_embedded_iam.js"),
  "kinesis.local.invalid": () => import("./emulator-kinesis/aws_emulator_embedded_kinesis.js"),
  "kms.local.invalid": () => import("./emulator-kms/aws_emulator_embedded_kms.js"),
  "lambda.local.invalid": () => import("./emulator-lambda/aws_emulator_embedded_lambda.js"),
  "opensearch.local.invalid": () => import("./emulator-opensearch/aws_emulator_embedded_opensearch.js"),
  "paymentcryptography.local.invalid": () => import("./emulator-paymentcryptography/aws_emulator_embedded_paymentcryptography.js"),
  "rds.local.invalid": () => import("./emulator-rds/aws_emulator_embedded_rds.js"),
  "redshift.local.invalid": () => import("./emulator-redshift/aws_emulator_embedded_redshift.js"),
  "route53.local.invalid": () => import("./emulator-route53/aws_emulator_embedded_route53.js"),
  "s3.local.invalid": () => import("./emulator-s3/aws_emulator_embedded_s3.js"),
  "s3control.local.invalid": () => import("./emulator-s3control/aws_emulator_embedded_s3control.js"),
  "sagemaker.local.invalid": () => import("./emulator-sagemaker/aws_emulator_embedded_sagemaker.js"),
  "scheduler.local.invalid": () => import("./emulator-scheduler/aws_emulator_embedded_scheduler.js"),
  "secretsmanager.local.invalid": () => import("./emulator-secretsmanager/aws_emulator_embedded_secretsmanager.js"),
  "ses.local.invalid": () => import("./emulator-ses/aws_emulator_embedded_ses.js"),
  "sfn.local.invalid": () => import("./emulator-sfn/aws_emulator_embedded_sfn.js"),
  "sns.local.invalid": () => import("./emulator-sns/aws_emulator_embedded_sns.js"),
  "sqs.local.invalid": () => import("./emulator-sqs/aws_emulator_embedded_sqs.js"),
  "ssm.local.invalid": () => import("./emulator-ssm/aws_emulator_embedded_ssm.js"),
  "sts.local.invalid": () => import("./emulator-sts/aws_emulator_embedded_sts.js"),
  "xray.local.invalid": () => import("./emulator-xray/aws_emulator_embedded_xray.js")
};
const clientsByAuthority = /* @__PURE__ */ new Map();
async function clientFor(authority) {
  let client = clientsByAuthority.get(authority);
  if (!client) {
    const [{ P3InMemoryHttpClient }, { handler }] = await Promise.all([
      import("./p3-in-memory-http.js"),
      AUTHORITY_MODULES[authority]()
    ]);
    client = new P3InMemoryHttpClient(handler);
    clientsByAuthority.set(authority, client);
  }
  return client;
}
const queueTailByAuthority = /* @__PURE__ */ new Map();
function callAuthority(authority, request) {
  const previous = queueTailByAuthority.get(authority) ?? Promise.resolve();
  const next = previous.then(() => clientFor(authority)).then((client) => client.fetch(request)).then(async (response) => {
    const body = await response.arrayBuffer();
    const isNullBodyStatus = response.status === 204 || response.status === 205 || response.status === 304;
    return new Response(isNullBodyStatus ? null : body, { status: response.status, statusText: response.statusText, headers: response.headers });
  });
  queueTailByAuthority.set(
    authority,
    next.catch(() => {
    })
  );
  return next;
}
async function invokeExecuteApi(request) {
  const retry = request.clone();
  const fromCloudFormation = await callAuthority(AUTHORITY_BY_SERVICE.cloudformation, request);
  if (!await isUnclaimedByRouter(fromCloudFormation)) {
    return fromCloudFormation;
  }
  return callAuthority(AUTHORITY_BY_SERVICE.apigateway, retry);
}
async function isUnclaimedByRouter(response) {
  if (response.status !== 404 && response.status !== 400) return false;
  try {
    const body = await response.clone().json();
    return body?.__type === "UnknownService" || body?.__type === "UnknownOperationException";
  } catch {
    return false;
  }
}
function authorityForSignedRequest(request) {
  const header = request.headers.get("authorization");
  if (!header) return null;
  const afterCredential = header.split("Credential=")[1];
  if (!afterCredential) return null;
  const scope = afterCredential.split(/[,\s]/)[0];
  const service = scope.split("/")[3];
  return AUTHORITY_BY_SERVICE[service] ?? null;
}
const realFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = (input, init) => {
  const request = input instanceof Request ? input : new Request(input, init);
  const url = new URL(request.url);
  if (url.hostname === "emulator.local.invalid" || url.hostname.endsWith(".emulator.local.invalid")) {
    const authority = authorityForSignedRequest(request);
    if (authority) {
      return callAuthority(authority, request);
    }
    return Promise.resolve(
      new Response(
        JSON.stringify({
          __type: "UnknownOperationException",
          message: "no service behind this front door claims this request"
        }),
        { status: 400, headers: { "content-type": "application/json" } }
      )
    );
  }
  if (Object.hasOwn(AUTHORITY_MODULES, url.hostname)) {
    return callAuthority(url.hostname, request);
  }
  if (url.hostname.endsWith(`.${AUTHORITY_BY_SERVICE.s3}`)) {
    return callAuthority(AUTHORITY_BY_SERVICE.s3, request);
  }
  if (/^[^.]+\.execute-api(-fips)?\./.test(url.hostname)) {
    return invokeExecuteApi(request);
  }
  if (url.hostname === "127.0.0.1") {
    const authority = LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT[Number(url.port)];
    if (authority) {
      return callAuthority(authority, request);
    }
  }
  return realFetch(input, init);
};
