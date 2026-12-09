#!/usr/bin/env bash
# Copies the CDK CLI's wasip2 browser build from the aws-cdk repo (where it's
# compiled and transpiled) into wasm/aws-cdk-wasip2, gitignored like
# coreutils' equivalent build output: a build artifact, not source.
set -euo pipefail

SOURCE="${AWS_CDK_WASIP2:-../../../../aws-cdk/tools/@aws-cdk/wasi/dist/browser}"

cd "$(dirname "$0")/.."
mkdir -p wasm
rm -rf wasm/aws-cdk-wasip2
cp -R "$SOURCE" wasm/aws-cdk-wasip2
