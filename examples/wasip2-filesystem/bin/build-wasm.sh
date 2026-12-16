#!/usr/bin/env bash
# Builds component/ (a Rust `wasm32-wasip2` component) and transpiles it to
# JS plus core modules in wasm/report, using the same JSPI options as the
# real aws-cli/aws-cdk/cdktn builds in packages/tools.
# Needs: rustup target add wasm32-wasip2
set -euo pipefail
script_dir="$(cd "$(dirname "$0")" && pwd)"
repo_root="$(cd "$script_dir/../../.." && pwd)"
TRANSPILE_DIR="${TRANSPILE_DIR:-$repo_root/tools/transpile}"
cd "$script_dir/.."
(cd component && cargo build --release --target wasm32-wasip2)
(cd "$TRANSPILE_DIR" && cargo build --release)
rm -rf wasm/report
"$TRANSPILE_DIR/target/release/transpile" \
	component/target/wasm32-wasip2/release/report.wasm wasm/report \
	--name report \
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
	--quiet
