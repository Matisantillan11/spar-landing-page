// Vite inlines these at build time, in both the client and the prerender (SSR) bundle.
const env = import.meta.env;

export const SITE_NAME = "Spar";

/** Production origin, no trailing slash. Canonical, OG, sitemap and llms.txt URLs are built from it. */
export const SITE_URL = (env.VITE_SITE_URL || "http://localhost:4173").replace(
  /\/$/,
  "",
);

/** Stripe Payment Link. Until it's set, "Get Spar" scrolls to pricing. */
export const CHECKOUT_URL = env.VITE_CHECKOUT_URL || "#pricing";

/** Monthly price shown on the pricing card, e.g. "$29". Hidden when empty. */
export const PRICE = env.VITE_PRICE || "";

/** ISO 4217 currency for structured data. */
export const PRICE_CURRENCY = env.VITE_PRICE_CURRENCY || "USD";

export const CREATE_COMMAND = "npm create spar@latest my-app";
