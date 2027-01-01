# farofus.com

The Farofus website. Astro, rendered on every request in a Cloudflare Worker.

## Requirements

- [mise](https://mise.jdx.dev) (installs Node and pnpm at the versions this project uses)

## Getting started

```bash
mise install
pnpm install
mise run dev      # http://localhost:3000
```

## Deploy

Copy `mise.local.toml.example` to `mise.local.toml`, fill in the Cloudflare credentials and run:

```bash
mise run deploy
```

The deploy publishes the `farofus-com` Worker. The `farofus.com` domain is attached to it by the OpenTofu code in `farofus/sysadmin`.

Conventions, structure and the other commands: [AGENTS.md](./AGENTS.md).

## License

Public domain, under [The Unlicense](./LICENSE).
