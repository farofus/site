# farofus.com

Site da holding **Farofus**, em **farofus.com**. Uma página de apresentação, no mesmo espírito do [peleteiro.net](https://peleteiro.net),
renderizada a cada pedido num Cloudflare Worker.

## Regras

1. **Task Runner**: SEMPRE use `mise run`.
   - Tasks são **FILE-BASED**: scripts bash em `.config/mise/tasks/`.
   - NUNCA use `scripts` no `package.json`.
2. **Gerenciador de Pacotes**: SEMPRE use `pnpm`.
   - NUNCA `npm install` ou `npx`. Use `pnpm install`, `pnpm exec`, `pnpm dlx`.
3. **Idioma**: código e textos do site em inglês; comentários, documentação e commits em **português** (Conventional Commits com gitmoji).
4. **Simplicidade**: código simples e direto. Sem over-engineering.
5. **Deploy** (`mise run deploy`) publica em produção: só quando o usuário pedir.
6. **Commit e push** só quando o usuário pedir. Nunca criar ou trocar de branch.
7. Scratch de agente só em `.tmp/`.

## Tech Stack

- **Framework**: Astro, `output: 'server'` (toda página é dinâmica)
- **Runtime**: Cloudflare Workers, via `@astrojs/cloudflare`
- **Configuração do Worker**: `cloudflare.config.ts` (CLI `cf`; não há `wrangler.toml`)
- **Estilo**: Tailwind CSS 4 (via `@tailwindcss/vite`)
- **Ferramentas**: mise (tasks), pnpm (pacotes), lefthook (git hooks)
- **Lint**: Prettier + prettier-plugin-astro (formatação), oxlint (análise estática), astro check (tipos)
- **Fonte**: Open Sans (via `@fontsource/open-sans`)

## Estrutura

```
src/
├── components/     # SocialLink
├── layouts/        # Layout base (Layout.astro)
├── middleware.ts   # cabeçalhos de segurança das páginas
├── pages/          # index, 404
└── styles/         # CSS global (Tailwind + animação do cursor)
public/             # favicon, robots.txt, _headers (só arquivos estáticos)
cloudflare.config.ts  # nome do Worker, conta, observabilidade
.config/mise/tasks  # tasks do mise (file-based)
```

## O que é dinâmico

O site é em **inglês** e toda página é renderizada no Worker a cada pedido (`output: 'server'`), sem nada pré-gerado.

Os cabeçalhos de segurança das páginas são postos no middleware, porque o `public/_headers` não vale para respostas geradas pelo Worker. A
CSP de produção só aceita `'self'`: não use script nem estilo inline.

## Infra

Este repo só publica o Worker `farofus-com`. O que é da zona mora no `farofus/sysadmin` (`tofu/cloudflare-site.tf`): o domínio `farofus.com`
ligado ao Worker, o `www` que redireciona para o apex e o HTTPS obrigatório. O deploy não mexe em domínio.

## Comandos

| Comando            | Descrição                                     |
| ------------------ | --------------------------------------------- |
| `mise run dev`     | Desenvolvimento em http://localhost:3000      |
| `mise run build`   | Build do Worker e dos assets                  |
| `mise run preview` | Build + Worker de produção rodando localmente |
| `mise run deploy`  | Build + deploy no Cloudflare (produção)       |
| `mise run lint`    | Corrige problemas (format + static + types)   |
| `mise run check`   | Verifica qualidade sem alterar (CI)           |
| `mise run upgrade` | Atualiza ferramentas e dependências           |
| `mise run clean`   | Limpa artefatos de build                      |

## Instruções para Agentes

1. Leia `AGENTS.md` no início.
2. Rode `mise run lint` e `mise run check` antes de entregar.
3. Mudou comportamento? Atualize este arquivo no mesmo commit.
