#!/usr/bin/env bash
# Vendors the real OpenTofu CLI, already compiled as a genuine WASI
# Preview 3 component via componentize-go (see
# opentofu/agents/wasip3-component-real-tofu.md for how), then transpiles
# it with JCO exactly the way webshell's own coreutils wasip3 component is
# transpiled (see vscode-wasm/webshell/bin/build-coreutils-preview3.sh).
#
# Unlike build-cdk-preview2.sh/build-aws-cli-preview2.sh, there is no
# simple upstream build step to shell out to here: rebuilding tofu-p3.wasm
# needs a non-upstream, patched Go toolchain (componentize-go's async
# support), so this script only vendors an already-built artifact. If
# SOURCE doesn't exist, rebuild it by following
# opentofu/agents/wasip3-component-real-tofu.md first.
set -euo pipefail

SOURCE="${TOFU_WASIP3_WASM:-/tmp/tofu-p3.wasm}"

if [ ! -f "$SOURCE" ]; then
	echo "error: $SOURCE not found - rebuild it following opentofu/agents/wasip3-component-real-tofu.md, or set TOFU_WASIP3_WASM" >&2
	exit 1
fi

cd "$(dirname "$0")/.."
rm -rf wasm/tofu-preview3
mkdir -p wasm/tofu-preview3

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp "$SOURCE" "$tmp/tofu.wasm"
npx --yes @bytecodealliance/jco@latest transpile \
	"$tmp/tofu.wasm" \
	--instantiation async \
	--out-dir wasm/tofu-preview3
