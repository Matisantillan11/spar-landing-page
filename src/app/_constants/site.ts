// Vite inlines these at build time, in both the client and the prerender (SSR) bundle.
const env = import.meta.env;

export const SITE_NAME = "Spar";

/** Production origin, no trailing slash. Canonical, OG, sitemap and llms.txt URLs are built from it. */
export const SITE_URL = (env.VITE_SITE_URL || "http://localhost:4173").replace(
  /\/$/,
  "",
);

/** Stripe Payment Link. Until it's set, "Get Spar" scrolls to the newsletter sign-up. */
export const CHECKOUT_URL = env.VITE_CHECKOUT_URL || "#stay-tuned";

/** Kit form action (Embed → HTML); receives a POST with an `email_address` field. */
export const NEWSLETTER_URL = env.VITE_NEWSLETTER_URL || "";

export const CREATE_COMMAND = "npm create spar@latest my-app";
