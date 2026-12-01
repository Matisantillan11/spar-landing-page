# Spar landing

The landing page that sells [Spar](../spar), the agentic-first Next.js boilerplate. Vite + React, prerendered to static HTML with full SEO, JSON-LD and `llms.txt`.

```bash
pnpm install
cp .env.example .env.local   # set VITE_SITE_URL, VITE_CHECKOUT_URL, VITE_PRICE
pnpm dev                     # http://localhost:5173
pnpm build                   # dist/: index.html (prerendered), robots.txt, sitemap.xml, llms.txt, og.png
pnpm audit:a11y              # axe + contrast at 320–1440px, overflow, keyboard, no-JS
```

Deploy `dist/` to any static host. Set the `VITE_*` variables in the host's build environment: canonical, OG, sitemap and `llms.txt` URLs are built from `VITE_SITE_URL` at build time.

Agents: start at [AGENTS.md](./AGENTS.md).
