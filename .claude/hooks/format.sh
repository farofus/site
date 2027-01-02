#!/usr/bin/env bash
# PostToolUse hook: formats + lints ONLY the edited file (Prettier + oxlint --fix).
# Prettier, not oxfmt: oxfmt does not support `.astro` files yet.
# Hooks run in a non-interactive shell without mise activated, hence `mise exec`.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$ROOT"

command -v mise >/dev/null 2>&1 || exit 0
[ -x node_modules/.bin/prettier ] || exit 0

file=$(mise exec -- jq -r '.tool_input.file_path // empty')
[ -n "$file" ] || exit 0
[ -f "$file" ] || exit 0

# Prettier decides what it supports; .prettierignore is honoured.
mise exec -- node_modules/.bin/prettier --write --ignore-unknown --log-level warn "$file" >/dev/null 2>&1 || true

case "$file" in
*.js | *.ts | *.cjs | *.mjs | *.jsx | *.tsx)
  if ! out=$(mise exec -- node_modules/.bin/oxlint --deny-warnings --fix "$file" 2>&1); then
    if [[ "$out" == *"No files found to lint"* ]]; then
      exit 0
    fi
    echo "oxlint found issues in $file:" >&2
    echo "$out" >&2
    exit 2
  fi
  ;;
esac

exit 0
