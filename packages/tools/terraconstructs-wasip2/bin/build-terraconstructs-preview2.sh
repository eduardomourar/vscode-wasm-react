#!/usr/bin/env bash
# Transpiles the already-built TerraConstructs wasip2 component
# (terraconstructs-base/tools/wasi/dist/terraconstructs.wasm - see that
# project's README for how it's built with componentize-js) into
# wasm/terraconstructs-preview2, gitignored like the other components'
# build output: a build artifact, not source.
#
# Unlike aws-cdk's own tools/@aws-cdk/wasi, this component ships no
# browser/JCO-transpiled output at all (only the raw .wasm + a Node
# bundle), so this script does the transpile itself - with the exact same
# JSPI options aws-cdk's own build.mjs uses, since this component is run
# through the same `wasm2.preview3.runPreview2Component`/
# `createPreview2ImportScope` host as the aws-cli/cdk components.
set -euo pipefail

SOURCE="${TERRACONSTRUCTS_WASM:-../../../../terraconstructs-base/tools/wasi/dist/terraconstructs.wasm}"

cd "$(dirname "$0")/.."
rm -rf wasm/terraconstructs-preview2

npx --yes @bytecodealliance/jco@latest transpile \
	"$SOURCE" \
	--name terraconstructs \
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
	-o wasm/terraconstructs-preview2
