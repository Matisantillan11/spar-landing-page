# Spar landing — agent guide

The marketing site that sells **Spar**, the agentic-first Next.js boilerplate (source: `../spar`). One page, prerendered to static HTML.

Vite 8 · React 19 · TypeScript strict · Tailwind 4 · Vitest + Testing Library + axe-core · Playwright (audit, OG image). Package manager: **pnpm**.

## Commands

| Task         | Command                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| Dev server   | `pnpm dev` (client-only render; the head/SEO tags exist only in builds)                       |
| Types        | `pnpm check:types`                                                                            |
| Lint         | `pnpm check:lint`                                                                             |
| Format       | `pnpm check:format` (`pnpm format` to write)                                                  |
| Tests        | `pnpm test` (specs + axe in jsdom)                                                            |
| Build        | `pnpm build` (client + SSR bundle → `scripts/prerender.mjs`)                                  |
| Browser a11y | `pnpm audit:a11y` after a build (axe incl. contrast at 320–1440px, overflow, keyboard, no-JS) |
| OG image     | `pnpm og:image` (rewrites `public/og.png` from the headline)                                  |

## Project documentation

### Always read

- [`FOUNDATIONS.md`](./FOUNDATIONS.md) — the same rulebook as the Spar boilerplate: naming, one folder per component, kind folders, constants/types split, JSDoc on utils, testing bar. Read it with the **Vite mapping** below; Next.js-only rules don't apply here.
- [`CONTRIBUTION.md`](./CONTRIBUTION.md) — branches, commits, PR evidence.

### Read when the task touches it

| Doc                                      | Read when the change touches…                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`DESIGN.md`](./DESIGN.md)               | Styling or tokens. The **Landing** section governs this site.                               |
| [`ACCESSIBILITY.md`](./ACCESSIBILITY.md) | Any markup, focus, motion or color (verify with the commands here, not the Storybook ones). |

### Vite mapping of FOUNDATIONS

| FOUNDATIONS says                                | Here                                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `app/<feature>/`, `page.tsx` entry              | `src/app/landing/page.tsx`; its `_components/`, `_constants/`, `_types/`, `_utils/`           |
| `app/_constants/site-url`                       | `src/app/_constants/site.ts` (`SITE_URL`, `CHECKOUT_URL`, `PRICE`, from `VITE_*` env)         |
| `metadata` / `sitemap.ts` / `robots.ts`         | `_utils/head.ts`, `_utils/structured-data.ts`, `_utils/llms-txt.ts` → `scripts/prerender.mjs` |
| `next/font`, `next/image`, `next/link`          | `@fontsource-variable/*` in `globals.css`; plain `<img>`/`<a>`                                |
| Server Components, Actions, tRPC, `server-only` | Not used: static page, no backend, no secrets                                                 |
| Storybook story per `components/ui/` item       | No `components/ui/` here; behavior is covered by `page.spec.tsx` + `pnpm audit:a11y`          |
| `~/` alias                                      | `~/*` → `src/*` (tsconfig + `vite.config.ts`)                                                 |

## Non-negotiables

1. **All copy lives in `src/app/landing/_constants/landing-copy.ts`.** The page, `llms.txt` and the JSON-LD are built from it, so never hard-code text in a component.
2. **Say only what Spar actually does.** Check claims against `../spar` (README, AGENTS.md, `packages/create-spar`, `LICENSE.md`). Spar has no auth, database or payments; there are no customers, testimonials or metrics yet. Don't invent any.
3. **Mobile first.** Write base classes for 320px and add `sm:`/`md:`/`lg:` upward. No horizontal scroll at 320px.
4. **WCAG 2.2 AA.** One `h1`, no skipped heading levels, skip link first, visible focus, 44px targets, `aria-hidden` on doodles/decoration, every animation off under `prefers-reduced-motion`.
5. **SEO/LLM output stays complete.** Content renders in the prerendered HTML (no client-only fetching); a new section is added to `renderLlmsTxt()`; questions go in the FAQ constant (they feed `FAQPage` JSON-LD).
6. **`VITE_*` values ship to the browser.** Never put a secret in one. New env vars go in `.env.example` and `src/vite-env.d.ts`.
7. No `any`, no `@ts-ignore`. Ship a spec with behavior.

## Definition of done

- [ ] `pnpm check:types`, `pnpm check:lint`, `pnpm check:format`, `pnpm test`, `pnpm build`, `pnpm audit:a11y` all pass.
- [ ] Copy changes reviewed as a copywriter: short sentences, concrete, no hype, true to `../spar`.
- [ ] Viewed at 390px and 1440px.
