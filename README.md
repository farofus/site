# farofus.com

The Farofus website. Astro, rendered on every request in a Cloudflare Worker.

## Requirements

- [mise](https://mise.jdx.dev) (installs Node, pnpm, Tilt and the other tools at the versions pinned in `mise.lock`)

## Getting started

```bash
mise trust && mise install
mise run prepare  # dependencies, git hooks, Astro types (idempotent)
mise run doctor   # confirms the environment is healthy
mise run dev      # Tilt brings the site up at http://localhost:3000
```

## Commands

| Command            | Description                                            |
| ------------------ | ------------------------------------------------------ |
| `mise run dev`     | Local environment through Tilt                         |
| `mise run lint`    | Fix formatting and lint problems                       |
| `mise run check`   | Format, static analysis, types, secrets and audit (CI) |
| `mise run test`    | Run the tests                                          |
| `mise run build`   | Build the Worker and the assets                        |
| `mise run preview` | Run the production build locally                       |
| `mise tasks`       | List every task                                        |

## Deploy

The deploy uses the project's own Cloudflare token, which can only deploy Workers. In `farofus/sysadmin`, `mise run project:env site` writes
it to `mise.local.toml` here (see `mise.local.toml.example`). Then run:

```bash
mise run deploy
```

The deploy publishes the `farofus-com` Worker. The `farofus.com` domain is attached to it by the OpenTofu code in `farofus/sysadmin`.

Conventions, structure and the other commands: [AGENTS.md](./AGENTS.md).

## License

Public domain, under [The Unlicense](./LICENSE).
