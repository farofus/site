---
name: fix
description: Automatically fixes formatting and lint issues via mise run lint, and resolves the rest manually without silencing errors
allowed-tools: Bash, Read, Edit
user-invocable: true
---

# Fix Quality Issues

Apply the automatic fixes:

```bash
mise run lint
```

This command runs `astro sync` and then:

- Formats (Prettier with `prettier-plugin-astro`, and `shfmt` for shell) —
  Prettier, not oxfmt, because oxfmt doesn't support `.astro` yet
- Fixes lint problems (`oxlint --fix`)
- Checks types (`astro check`)

Then:

1. Run `mise run check` to see what's left.
2. Type errors and non-autofixable lint errors require manual fixes — resolve
   them one by one, respecting the project's conventions.
3. **Never silence an error** with `any`, `// @ts-ignore`, `nolint`
   or equivalent — fix the cause.
4. Report how many files were modified and what remains.
