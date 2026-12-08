#!/usr/bin/env bash
# Copies the AWS CLI's wasip2 browser build from the wasm-web-shell repo
# (where `cargo build` + packages/wasi-engine/build.rs compile and
# transpile it) into wasm/aws-cli-preview2, gitignored like the CDK
# component's equivalent build output: a build artifact, not source.
set -euo pipefail

SOURCE="${AWS_CLI_WASI_BROWSER_DIR:-../../../../wasm-web-shell/www/aws-cli/component}"

cd "$(dirname "$0")/.."
mkdir -p wasm
rm -rf wasm/aws-cli-preview2
cp -R "$SOURCE" wasm/aws-cli-preview2
