---
name: check
description: Runs the code quality checks (lint, types, format) without changing anything
allowed-tools: Bash, Read
---

# Check code quality

Run the full check without changing anything:

```bash
mise run check
```

This command checks:

- Formatting (Prettier --check)
- Static analysis (oxlint --deny-warnings)
- Types (astro check)

After running it:

1. If there are errors, list them grouped by type
2. Suggest `/fix` to fix automatically whatever can be fixed
3. For errors that need a manual fix, explain how to solve them
