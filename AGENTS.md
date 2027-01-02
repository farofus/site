# farofus.com

Single source of truth for AI agents working in this repository (`CLAUDE.md` is a symlink to this file).

The **Farofus** website, at **farofus.com**. A single landing page, in the same spirit as [peleteiro.net](https://peleteiro.net), rendered
on every request in a Cloudflare Worker. The repository is **open source and public** (The Unlicense).

## Golden rules

The always-on rules live in [`.agents/rules/`](./.agents/rules/); the ones below are the summary.

1. **Task runner**: ALWAYS use `mise run` (or `mr`). Tasks are **file-based** bash scripts in `.config/mise/tasks/`; NEVER add `scripts` to
   `package.json` or tasks to `mise.toml` (`004-mise-only`).
2. **Tooling through mise**: every CLI is pinned in `mise.toml` and locked in `mise.lock`. Env defaults live in `mise.toml`; secrets only in
   `mise.local.toml` (gitignored), never in `.env`.
3. **Package manager**: ALWAYS `pnpm` (`pnpm exec`, `pnpm dlx`); never `npm` or `npx`. Never pin versions when adding a dependency.
4. **Language**: everything is in **English**: code, site copy, comments, documentation, task descriptions and commits (`003-language`).
5. **Public repository**: nothing private enters it. No secrets, no personal e-mail addresses, no internal hostnames, no absolute paths;
   example data only.
6. **Simplicity**: simple, direct code a junior can follow. Files between 50 and 350 lines where practical. No over-engineering.
7. **Deploy** (`mise run deploy`) publishes to production: only when the user asks (`002-no-destructive`).
8. **Git**: commit and push only when the user asks; never create or switch branches. The agent configs deny force pushes outright. Stage
   selectively (`git add <file>`) and never bypass hooks (`--no-verify`).
9. **Scratch files** go in `.tmp/` only (gitignored).
10. **Diagrams** in docs are Mermaid, never ASCII art.

## Stack

| Layer          | Choice                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------ |
| Framework      | Astro 7, `output: 'server'` (every page is rendered on each request; nothing is pre-generated)               |
| Runtime        | Cloudflare Workers, through `@astrojs/cloudflare`                                                            |
| Worker config  | `cloudflare.config.ts`, deployed with the Cloudflare CLI (`cf`). There is no Wrangler and no `wrangler.toml` |
| Styling        | Tailwind CSS 4 (through `@tailwindcss/vite`); Open Sans through `@fontsource/open-sans`                      |
| Format         | Prettier + `prettier-plugin-astro` (not oxfmt: it has no `.astro` support), `shfmt` for shell                |
| Static / types | `oxlint`, `shellcheck`, `actionlint`, `astro check`                                                          |
| Tests          | Vitest (`passWithNoTests`: the site has no tests yet)                                                        |
| Tooling        | mise (tools, env, tasks), pnpm, lefthook (git hooks), gitleaks, Tilt (local dev)                             |
| Agents         | Shared `.agents/` (rules, skills) mirrored in `.claude/`, `.codex/` and `.antigravity/`                      |

TypeScript stays on **6**: `astro check` does not support TypeScript 7 yet (`mise run upgrade:deps` rejects it on purpose).

## Territory map

| Path                   | Purpose                                                                      |
| ---------------------- | ---------------------------------------------------------------------------- |
| `src/pages/`           | `index.astro`, `404.astro`                                                   |
| `src/layouts/`         | `Layout.astro`, the base layout every page uses                              |
| `src/components/`      | `SocialLink.astro`                                                           |
| `src/middleware.ts`    | Security headers and the production CSP of the pages                         |
| `src/styles/`          | Global CSS (Tailwind + the cursor animation)                                 |
| `public/`              | Static files only: favicon, `robots.txt`, `_headers`                         |
| `astro.config.mjs`     | Astro, adapter and Vite configuration                                        |
| `cloudflare.config.ts` | Worker name, account, observability                                          |
| `mise.toml`            | Tools and env defaults (`mise.lock` pins them on every platform)             |
| `.config/mise/tasks/`  | The mise tasks                                                               |
| `.config/bin/`         | Wrappers on `PATH` through mise: `mr` (= `mise run`), `gac`, `shell-files`   |
| `Tiltfile`             | Local development environment                                                |
| `.agents/`             | Rules and skills shared by every agent (`.claude/skills` is a symlink to it) |

## What is dynamic

The security headers of the pages are set in the middleware, because `public/_headers` does not apply to responses generated by the Worker.
The production CSP only accepts `'self'`: do not use inline scripts or styles (`006-astro`, skill `frontend`).

## Infrastructure

This repo only publishes the `farofus-com` Worker. What belongs to the zone lives in `farofus/sysadmin` (`tofu/cloudflare-site.tf`): the
`farofus.com` domain attached to the Worker, the `www` redirect to the apex and mandatory HTTPS. The deploy does not touch the domain.

The deploy credentials are the project's own Cloudflare token, which can only deploy Workers. `farofus/sysadmin` writes them to
`mise.local.toml` (see `mise.local.toml.example`); `mise run prepare` never creates that file.

## How to run

| Command            | Description                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `mise run prepare` | Converge the environment: dependencies, executable tasks, git hooks, Astro types (idempotent) |
| `mise run doctor`  | Read-only diagnostics of the environment                                                      |
| `mise run dev`     | Local environment through Tilt (`tilt up`): `astro dev` at http://localhost:3000              |
| `mise run lint`    | Fix problems (format + static + types)                                                        |
| `mise run check`   | Check without changing anything: format, static, types, secrets, audit (CI)                   |
| `mise run test`    | Run the tests (Vitest)                                                                        |
| `mise run build`   | Build the Worker and the assets                                                               |
| `mise run preview` | Build + production Worker running locally (with the production CSP)                           |
| `mise run deploy`  | Build + deploy to Cloudflare (**production**)                                                 |
| `mise run upgrade` | Upgrade tools (`mise.lock`) and dependencies                                                  |
| `mise run clean`   | Remove every generated file (`git clean -fdX`, keeps `mise.local.toml`)                       |

CI (`.github/workflows/ci.yml`) runs the same `check`, `test` and `build` tasks and uses no repository secret.

## Tests

Bug = Test: reproduce the failure with a test first, then fix (skill `new-test`). Tests live next to the source (`file.test.ts`) and run
with `mise run test`.

## Code conventions

- TypeScript: skill `typescript` (strict, no `any`). Shell: skill `bash` (clean `shellcheck`, `set -euo pipefail`).
- Pages and components: skill `frontend` and rule `006-astro`.
- Comments explain **why**, never what (`005-comments`).
- New tasks: skill `new-task`. Environment variables: skill `env`. Documentation: skill `docs`.

## Language and commits

Documentation, comments and commits are in **English**. Commits follow Conventional Commits, with an optional leading gitmoji (`feat: ...`
or `✨ feat: ...`); the `commit-msg` hook enforces it (skill `commit`).

## Instructions for agents

1. Run `mise run lint`, `mise run check` and `mise run test` before handing off.
2. Behavior, commands or structure changed? Update this file and `README.md` in the same commit.
