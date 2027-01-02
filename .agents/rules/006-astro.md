---
trigger: always_on
---

# Astro Conventions

- Base layout: `src/layouts/Layout.astro` (every page must use it).
- Dynamic output: pages are rendered in the Worker on each request; nothing is pre-generated.
- No inline scripts or styles: the production CSP only accepts `'self'` (`src/middleware.ts`).
- Tailwind CSS 4: use utility classes, avoid custom CSS.
- Open Sans: default font through `@fontsource/open-sans`.
- Always run `mise run lint` after editing `.astro` files.
