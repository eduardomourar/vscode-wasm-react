#!/usr/bin/env bash
# Vendors the real OpenTofu CLI, already compiled as a genuine WASI
# Preview 3 component via componentize-go (see
# opentofu/agents/wasip3-component-real-tofu.md for how), then transpiles
# it with JCO exactly the way webshell's own coreutils wasip3 component is
# transpiled (see vscode-wasm/webshell/bin/build-coreutils-preview3.sh).
#
# Unlike build-cdk-preview2.sh/build-aws-cli-wasip2.sh, there is no
# simple upstream build step to shell out to here: rebuilding tofu-p3.wasm
# needs a non-upstream, patched Go toolchain (componentize-go's async
# support), so this script only vendors an already-built artifact. If
# SOURCE doesn't exist, rebuild it by following
# opentofu/agents/wasip3-component-real-tofu.md first.
set -euo pipefail

SOURCE="${OPENTOFU_WASIP3:--../../../../opentofu/dist/opentofu-wasip3.wasm}"

if [ ! -f "$SOURCE" ]; then
	echo "error: $SOURCE not found - rebuild it following opentofu/agents/wasip3-component-real-tofu.md, or set TOFU_WASIP3_WASM" >&2
	exit 1
fi

cd "$(dirname "$0")/.."
rm -rf wasm/opentofu-wasip3
mkdir -p wasm/opentofu-wasip3

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp "$SOURCE" "$tmp/tofu.wasm"
npx --yes @bytecodealliance/jco@latest transpile \
	"$tmp/tofu.wasm" \
	--instantiation async \
	--out-dir wasm/opentofu-wasip3
