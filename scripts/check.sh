#!/usr/bin/env bash
set -euo pipefail

target=${1:-.}
corepack_cache=${COREPACK_HOME:-/tmp/dsh-corepack}

if [[ ! -d "$target/.git" || ! -f "$target/pnpm-workspace.yaml" ]]; then
  echo "error: target is not a DeepSeek Harness checkout: $target" >&2
  exit 1
fi

cd -- "$target"
COREPACK_HOME="$corepack_cache" pnpm exec tsc -b packages/client/ui-conversation/tsconfig.json
COREPACK_HOME="$corepack_cache" pnpm exec vitest run packages/client/ui-conversation/tests
COREPACK_HOME="$corepack_cache" pnpm run test:gui
COREPACK_HOME="$corepack_cache" pnpm --filter @deepseek-ai/dsh-client-ui-conversation bundle
COREPACK_HOME="$corepack_cache" pnpm --filter @deepseek-ai/dsh-web-frontend run build
