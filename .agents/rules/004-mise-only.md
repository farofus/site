---
trigger: always_on
---

# Task Runner: mise Only

Use ONLY `mise` to run project tasks (`mise run <task>` or `mr <task>`). NEVER run `npm run` or `pnpm run` tasks.

## Correct

```bash
mise run prepare
mise run dev
mise run lint
mise run check
mise run test
mise run build
```

## Wrong

```bash
npm run lint      # ❌
pnpm run test     # ❌
npx astro build   # ❌
```

## Package manager

- Use `pnpm` exclusively to manage dependencies; never pin versions when adding packages.
- Use `pnpm exec` or `pnpm dlx` instead of `npx`.

## File-based tasks

- Tasks are executable bash scripts in `.config/mise/tasks/` (skill `new-task`).
- Every task starts with `#!/usr/bin/env bash`, then `#MISE description="..."` (in English), then `set -euo pipefail`.
- Subtasks use subdirectories (`lint/format/ts` runs as `mise run lint:format:ts`); `_default` is the entry point of a group.
- NEVER define tasks in `mise.toml` or add `scripts` to `package.json`.
