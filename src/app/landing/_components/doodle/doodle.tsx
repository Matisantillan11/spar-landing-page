import { cn } from "~/utils/cn";
import { DOODLES } from "./constants";
import type { DoodleProps } from "./types";

export default function Doodle({
  name,
  className,
  strokeWidth = 3,
  draw,
}: DoodleProps) {
  const { viewBox, paths } = DOODLES[name];
  // These stretch to the box they mark, so the stroke must not stretch with them.
  const stretch = name === "underline" || name === "encircle";
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      preserveAspectRatio={stretch ? "none" : undefined}
      data-on-view={draw === "view" ? "" : undefined}
      className={cn(
        "pointer-events-none overflow-visible",
        draw && "doodle-draw",
        className,
      )}
    >
      {paths.map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          vectorEffect={stretch ? "non-scaling-stroke" : undefined}
        />
      ))}
    </svg>
  );
}
