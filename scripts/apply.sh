#!/usr/bin/env bash
set -euo pipefail

target=${1:-.}
script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
repository_dir=$(cd -- "$script_dir/.." && pwd)
patch_file="$repository_dir/patches/dsh-ui-concise.patch"

if [[ ! -d "$target/.git" || ! -d "$target/packages/client/ui-conversation" ]]; then
  echo "error: target is not a DeepSeek Harness Git checkout: $target" >&2
  exit 1
fi

git -C "$target" apply --3way "$patch_file"
echo "Applied dsh-ui-concise to $target"
