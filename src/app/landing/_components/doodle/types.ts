import type { DOODLES } from "./constants";

export type DoodleName = keyof typeof DOODLES;

export type DoodleProps = {
  name: DoodleName;
  className?: string;
  strokeWidth?: number;
  /** "load" draws once on page load, "view" as it scrolls in. Omit to show it static. */
  draw?: "load" | "view";
};
