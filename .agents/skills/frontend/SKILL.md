---
name: frontend
description: Frontend standard of this site — Astro components, Tailwind CSS 4, no client JavaScript, strict CSP, accessibility, performance. Use when building or reviewing pages, components or styles.
allowed-tools: Read, Grep, Glob
---

# Frontend — components, design, a11y, performance

Project copy of the `frontend` template, specialized for this repo: a
landing page in Astro, rendered in a Cloudflare Worker. The template's
React stack (shadcn/ui on Base UI, CVA, stores) does **not** apply here —
there is no UI framework, and adding one needs a reason.

## Stack

- **Astro components** (`.astro`) only: HTML rendered in the Worker, zero
  JavaScript shipped to the browser.
- **Styling**: Tailwind CSS 4 utility classes (through `@tailwindcss/vite`).
  Custom CSS lives only in `src/styles/global.css`, for what utilities
  cannot express (the cursor animation).
- **Font**: Open Sans, self-hosted through `@fontsource/open-sans`.
- If the site ever needs interactive components: shadcn/ui on **Base UI**
  (never Radix), as Astro islands — record the decision in `AGENTS.md`.

## The CSP shapes what is possible

The production CSP only accepts `'self'` (`src/middleware.ts`):

- No inline `<script>`, no inline `style=""`, no `<style>` emitted inline
  (`build.inlineStylesheets: 'never'` in `astro.config.mjs`).
- No third-party fonts, images, scripts or analytics: everything is served
  from the site itself. Inline SVG markup is fine.
- In development Vite injects inline code, so the CSP is only set in
  production: verify CSP-sensitive changes with `mise run preview`.

## Components

- Every page uses `src/layouts/Layout.astro`.
- One component per CamelCase file in `src/components/`; props typed with
  an `interface Props`.
- Compose with slots rather than prop spaghetti.

## Aesthetic

The bar is "feels designed", not "works":

- **Generous spacing** — whitespace is a feature; cramped UI reads as broken.
- **Micro-interactions** — hover/focus feedback where it makes sense, with
  CSS transitions only (no animation library). Subtle and fast (≤200ms).
- **Consistency beats novelty** — reuse Tailwind's scale (spacing, radius,
  colors); one-off values are a smell.

## Accessibility

- Keep semantic elements (`a`, `button`, `nav`, `h1`…); never a clickable
  `div`.
- **Visible focus** (`focus-visible:` styles) on every interactive element —
  never `outline-none` without a replacement.
- Sufficient contrast; state never conveyed by color alone.
- Images with meaningful `alt`; icon-only links with an accessible label
  (see `SocialLink.astro`).
- Honour `prefers-reduced-motion` for anything that moves.

## Performance

- No client JavaScript by default; an island (`client:*`) must justify
  itself.
- Images sized to avoid CLS; the adapter's image service is `passthrough`
  (no transformation at the edge), so ship them already optimized.
- No blocking font loads: only the weights actually used, with
  `font-display: swap`.
- Bundle discipline: check what a new dependency costs before adding it —
  prefer composing what already exists.

## Checklist for a new component/page

- [ ] Uses `Layout.astro`; semantic HTML.
- [ ] Tailwind utilities; no inline script or style.
- [ ] Keyboard path and visible focus tested.
- [ ] Verified under the production CSP (`mise run preview`).
- [ ] `mise run lint` and `mise run check` pass.
