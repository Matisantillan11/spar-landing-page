/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CHECKOUT_URL?: string;
  readonly VITE_NEWSLETTER_URL?: string;
}

declare const __BUILD_YEAR__: number;
