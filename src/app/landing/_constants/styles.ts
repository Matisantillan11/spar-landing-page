export const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const BUTTON_BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-display text-sm font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-primary text-primary-foreground hover:bg-gray-300 ${FOCUS_RING}`;

export const BUTTON_OUTLINE = `${BUTTON_BASE} border border-gray-600 text-foreground hover:border-gray-400 hover:bg-accent ${FOCUS_RING}`;

export const H2 =
  "font-display text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance";

export const H3 = "font-display text-xl font-bold tracking-[-0.015em]";

export const LEAD = "text-lg leading-relaxed text-muted-foreground";

export const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12";

/** Tag pill on gradient cards (Postiz-style eyebrow). */
export const TAG =
  "self-start rounded-full bg-white/12 px-3 py-1 font-display text-xs font-semibold tracking-[0.12em] uppercase";
