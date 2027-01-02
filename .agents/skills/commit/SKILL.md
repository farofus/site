---
name: commit
description: Creates a git commit using Conventional Commits (+ gitmoji when the history uses it), message in the project's documentation language, selective staging. Use when the user asks to commit.
allowed-tools: Bash, Read, Glob, Grep
user-invocable: true
---

# Create Commit

Project copy of the `commit` template. This repository is public and in
English: commit messages are **always in English**, Conventional Commits,
with an **optional** leading gitmoji (the `commit-msg` hook accepts both).

## Steps

### 1. Gather information (in parallel)

```bash
git status                  # Modified/untracked files
git diff --staged --stat    # Summary of staged changes
git diff --stat             # Summary of unstaged changes
git log --oneline -10       # Style reference (language, gitmoji, scopes)
```

If there are no changes (staged or unstaged), report that and stop.

### 2. Staging

- If there are **staged** changes, use them as the basis for the commit.
- If there are **unstaged** changes, stage the relevant files with
  `git add <file>` — NEVER `git add -A` or `git add .`.
- **NEVER stage** files containing secrets (`.env`, `credentials.json`,
  tokens, keys).

### 3. Analyze

```bash
git diff --staged
```

Understand the nature of the change (and the *why*) before writing the
message.

### 4. Message

**Language**: English (`.agents/rules/003-language.md`).

**Format**: Conventional Commits; the gitmoji prefix is optional.

| Type | Emoji | Use |
|------|-------|-----|
| `feat` | ✨ | New feature |
| `fix` | 🔧 | Bug fix |
| `refactor` | ♻️ | Refactoring without behavior change |
| `chore` | ⬆️ | Dependencies, maintenance |
| `docs` | 📝 | Documentation |
| `test` | 🧪 | Tests |
| `perf` | ⚡ | Performance |
| `ci` | 🔄 | CI/CD |
| `security` | 🔐 | Security |
| `deprecation` | 🗑️ | Removal of obsolete code |

`{emoji} {type}({scope}): {description}`

- **Scope**: optional; the affected area (e.g. `pages`, `csp`, `ci`).
- **Description**: concise, focused on the *why*, no trailing period.

Examples:
- `✨ feat(pages): add the contact link to the home page`
- `🔧 fix(csp): allow self-hosted fonts in production`
- `docs: open-source the site under the Unlicense, in English`

### 5. Create the commit

```bash
git commit -m "$(cat <<'EOF'
{emoji} {type}({scope}): {description}
EOF
)"
```

### 6. Verify

If a pre-commit hook fails: fix the problem, stage it, and create a **NEW**
commit (not `--amend`). After success, report the hash and message.

## Rules

- **NEVER** `--no-verify` or `--no-gpg-sign` (hooks and signing always run).
- `--amend` only on a commit not yet published and with an explicit request.
- **NEVER** push without the user asking.
- **NEVER** create an empty commit.
- **NEVER** commit without the user asking.
