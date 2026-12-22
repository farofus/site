---
globs: src/**/*.astro
---

Convenções para componentes Astro:

- Layout base: `src/layouts/Layout.astro` (todas as páginas devem usá-lo)
- Output dinâmico: as páginas são renderizadas no Worker a cada pedido
- Texto visível do site em inglês
- Sem script ou estilo inline: a CSP de produção só aceita `'self'`
- Tailwind CSS 4: use classes utilitárias, evite CSS customizado
- Open Sans: fonte padrão via `@fontsource/open-sans`
- Sempre execute `mise run lint` após editar arquivos `.astro`
