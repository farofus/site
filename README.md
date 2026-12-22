# farofus.com

Site da holding Farofus. Astro renderizado a cada pedido num Cloudflare Worker.

## Requisitos

- [mise](https://mise.jdx.dev) (instala Node e pnpm nas versões do projeto)

## Começando

```bash
mise install
pnpm install
mise run dev      # http://localhost:3000
```

## Deploy

Copie `mise.local.toml.example` para `mise.local.toml`, preencha as credenciais da Cloudflare e rode:

```bash
mise run deploy
```

O deploy publica o Worker `farofus-com`. O domínio `farofus.com` é ligado a ele pelo tofu do `farofus/sysadmin`.

Convenções, estrutura e demais comandos: [AGENTS.md](./AGENTS.md).
