---
name: fix
description: Automatically fixes formatting and lint problems in the code
allowed-tools: Bash, Read
---

# Fix code problems

Run the lint with auto-fix:

```bash
mise run lint
```

This command runs `astro sync` and then automatically fixes:

- Formatting (Prettier)
- Lint problems (oxlint --fix)
- Type checking (astro check)

After running it:

1. Report how many files were changed
2. If errors that need a manual fix remain, list them
3. Suggest running `/check` to confirm everything is fine
