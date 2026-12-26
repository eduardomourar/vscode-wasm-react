import { Uri } from 'vscode';
export const EMULATOR_ENDPOINT = 'https://emulator.local.invalid';
let emulatorLoaded;
/**
 * Every signed call from the browser now reaches its OWN service's standalone component —
 * `external-dispatch-bridge.js`'s own authority table, unmodified — rather than being
 * special-cased onto `cloudformation.local.invalid`'s bundle. That bundle still exists on
 * the `aws-emulator` side (`core/embedded-cloudformation`'s `build_router` still registers
 * s3/iam/ssm/ecr/kms/lambda/apigateway alongside CloudFormation itself), but it is there
 * for CloudFormation's OWN in-process `ctx.callback()` during a literal `CreateStack` -
 * never exercised by a `cdktn deploy`'s direct, signed OpenTofu AWS calls, which is what
 * this bridge serves. Special-casing ANY of those services onto the bundle here, while a
 * sibling service (now or later) reaches it only through
 * `embedded_console::sibling::SiblingDispatch`'s FIXED per-service authority
 * (`core/embedded-console/src/sibling.rs`'s `AUTHORITY_BY_SERVICE`, mirrored in
 * `external-dispatch-bridge.js`'s own `LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT`/
 * `AUTHORITY_MODULES`), splits one
 * service's state across two engines that never see the same write — which is exactly what
 * surfaced as apigateway's `UpdateAccount` `BadRequestException` ("the role ARN does not
 * have required permissions configured"): a CloudWatch role IAM genuinely holds, asked of
 * a DIFFERENT, empty IAM that correctly answers `NoSuchEntityException` for it. Routing
 * every browser-signed call the same way `SiblingDispatch` already would is what keeps
 * that from recurring for any other pair of services.
 */
export function loadEmulator(extensionUri) {
    if (emulatorLoaded === undefined) {
        const uri = Uri.joinPath(extensionUri, 'wasm', 'external-dispatch-bridge.js');
        emulatorLoaded = import(`${uri.toString()}`).then(() => { });
    }
    return emulatorLoaded;
}
//# sourceMappingURL=emulator.js.map