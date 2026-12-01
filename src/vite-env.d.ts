/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CHECKOUT_URL?: string;
  readonly VITE_PRICE?: string;
  readonly VITE_PRICE_CURRENCY?: string;
}

declare const __BUILD_YEAR__: number;
