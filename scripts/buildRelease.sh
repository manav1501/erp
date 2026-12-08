#!/usr/bin/env bash
# Stockroom release build wrapper (D35 section 4).
# Contract-first ordered build only. No DB connect, provision, seed, migrate, or reset.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "stockroom buildRelease: starting (no DB side effects)"

if [[ ! -f pnpm-lock.yaml ]]; then
  echo "error: pnpm-lock.yaml missing; refusing unlockable install" >&2
  exit 1
fi

EXPECTED_NODE="$(tr -d '[:space:]' < .node-version)"
ACTUAL_NODE="$(node -v | sed 's/^v//')"
if [[ "$ACTUAL_NODE" != "$EXPECTED_NODE" ]]; then
  echo "error: Node version mismatch: expected ${EXPECTED_NODE}, got ${ACTUAL_NODE}" >&2
  exit 1
fi

EXPECTED_PNPM="$(node -p "require('./package.json').packageManager.replace(/^pnpm@/,'')")"
ACTUAL_PNPM="$(pnpm -v)"
if [[ "$ACTUAL_PNPM" != "$EXPECTED_PNPM" ]]; then
  echo "error: pnpm version mismatch: expected ${EXPECTED_PNPM}, got ${ACTUAL_PNPM}" >&2
  exit 1
fi

echo "node=${ACTUAL_NODE} pnpm=${ACTUAL_PNPM}"

pnpm install --frozen-lockfile
pnpm run format:check
pnpm run lint
pnpm run typecheck
pnpm run build

echo "stockroom buildRelease: completed successfully"
