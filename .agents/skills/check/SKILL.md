---
name: check
description: Runs the project's quality checks (format, static analysis, types, secrets, audit) without changing anything, via mise run check
allowed-tools: Bash, Read
user-invocable: true
---

# Check Code Quality

Run the full check **without making changes**:

```bash
mise run check
```

This is the same command CI runs. It checks:

- Formatting (`prettier --check`, `shfmt -d`)
- Static analysis (`oxlint --deny-warnings`, `shellcheck`, `actionlint`,
  and the Codex execpolicy guard-rails when `codex` is installed)
- Types (`astro check`)
- Secrets in the git history (`gitleaks`)
- Dependencies (`pnpm audit --audit-level=critical`)

Each group also runs alone (`mise run check:format`, `check:static`,
`check:types`, `check:secrets`, `check:audit`). Never invent a direct lint
command when there is a task for it (`mise tasks` lists them).

After running:

1. If there are errors, list them organized by type (formatting / lint /
   types).
2. Suggest `/fix` to automatically fix whatever is possible.
3. For errors that require manual fixes, explain how to resolve them.
