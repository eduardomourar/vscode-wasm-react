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
#
# Transpiled via tools/transpile, not `npx jco transpile` - see
# opentofu-wasip3/bin/build-opentofu-wasip3.sh for why, and for what that
# native binary doesn't produce (no `.d.ts`/types) that this script's
# previous `npx jco` invocation did.
set -euo pipefail

SOURCE="${AWS_CDK_WASIP2:-../../../../aws-cdk-cli/packages/@aws-cdk/wasip2/dist/aws-cdk.wasm}"

# Set TRACE_WASI_CALLS=1 to log every lifted/lowered WASI call (name,
# arguments, return value) to the browser console - same as jco CLI's own
# `--tracing` flag, and the same env var aws-emulator's own (now removed)
# build.rs used for this.
TRACE_WASI_CALLS="${TRACE_WASI_CALLS:-}"

script_dir="$(cd "$(dirname "$0")" && pwd)"
repo_root="$(cd "$script_dir/../../../.." && pwd)"
TRANSPILE_DIR="${TRANSPILE_DIR:-$repo_root/tools/transpile}"

cd "$script_dir/.."
rm -rf wasm/aws-cdk-wasip2

(cd "$TRANSPILE_DIR" && cargo build --release)
transpile_flags=(
	--name aws-cdk
	--async-mode jspi
	--async-imports
		'wasi:io/poll#poll'
		'wasi:io/poll#[method]pollable.block'
		'wasi:io/streams#[method]input-stream.blocking-read'
		'wasi:io/streams#[method]input-stream.blocking-skip'
		'wasi:io/streams#[method]output-stream.blocking-flush'
		'wasi:io/streams#[method]output-stream.blocking-write-and-flush'
		'wasi:io/streams#[method]output-stream.blocking-write-zeroes-and-flush'
		'wasi:io/streams#[method]output-stream.blocking-splice'
	--async-exports '*'
	--async-imports-may-return-sync
	--instantiation async
	--bindgen-enable-wasm-exnref
	--quiet
)
if [ -n "$TRACE_WASI_CALLS" ]; then
	transpile_flags+=(--tracing)
fi
"$TRANSPILE_DIR/target/release/transpile" \
	"$SOURCE" wasm/aws-cdk-wasip2 \
	"${transpile_flags[@]}"
