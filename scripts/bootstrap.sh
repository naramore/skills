#!/usr/bin/env bash
# First checkout, or after a pstack update: fetch pstack sparsely, then build the Pi harness tree.
set -euo pipefail
cd "$(dirname "$0")/.."
# --init only: never reset a checkout the Update recipe just moved
[ -e vendor/cursor-plugins/.git ] || git submodule update --init --depth 1 vendor/cursor-plugins
git -C vendor/cursor-plugins sparse-checkout set --no-cone pstack harness/pstack LICENSE
node scripts/generate-harness.mjs Pi harness/pi.md harness/pstack
echo "pstack $(git -C vendor/cursor-plugins rev-parse --short HEAD)"
