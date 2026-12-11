#!/usr/bin/env bash
# Transpiles the already-built AWS CDK wasip2 component
# (aws-cdk/tools/@aws-cdk/wasi/dist/aws-cdk.wasm - see that project's
# build.mjs for how it's built with componentize-js) into
# wasm/aws-cdk-wasip2, gitignored like the other components' build
# output: a build artifact, not source.
#
# aws-cdk's own tools/@aws-cdk/wasi ships no browser/JCO-transpiled output
# at all (only the raw .wasm + a Node bundle), so this script does the
# transpile itself - with the exact same JSPI options
# cdktn-wasip2/bin/build-cdktn-wasip2.sh uses, since this component is run
# through the same `wasm2.preview3.runPreview2Component`/
# `createPreview2ImportScope` host as the aws-cli/cdktn components.
set -euo pipefail

SOURCE="${AWS_CDK_WASIP2:-../../../../aws-cdk/tools/@aws-cdk/wasi/dist/aws-cdk.wasm}"

cd "$(dirname "$0")/.."
rm -rf wasm/aws-cdk-wasip2

npx --yes @bytecodealliance/jco@latest transpile \
	"$SOURCE" \
	--name aws-cdk \
	--async-mode jspi \
	--async-imports \
		'wasi:io/poll#poll' \
		'wasi:io/poll#[method]pollable.block' \
		'wasi:io/streams#[method]input-stream.blocking-read' \
		'wasi:io/streams#[method]input-stream.blocking-skip' \
		'wasi:io/streams#[method]output-stream.blocking-flush' \
		'wasi:io/streams#[method]output-stream.blocking-write-and-flush' \
		'wasi:io/streams#[method]output-stream.blocking-write-zeroes-and-flush' \
		'wasi:io/streams#[method]output-stream.blocking-splice' \
	--async-exports '*' \
	--async-imports-may-return-sync \
	--instantiation async \
	--bindgen-enable-wasm-exnref \
	--quiet \
	-o wasm/aws-cdk-wasip2
