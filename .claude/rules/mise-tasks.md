---
globs: .config/mise/tasks/**
---

mise tasks are file-based bash scripts in `.config/mise/tasks/`.

Conventions:

- Always start with `#!/usr/bin/env bash` and `set -euo pipefail`
- Use `#MISE description="..."` for the description (in English)
- Subtasks use subdirectories (e.g. `lint/format/ts`)
- The `_default` file is the entry point of each group
- Run subtasks with `mise run <group>:<subtask>`
- NEVER add scripts to `package.json`
