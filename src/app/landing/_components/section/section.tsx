import { CONTAINER, H2, LEAD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Doodle from "../doodle";
import type { SectionProps } from "./types";

export default function Section({ id, title, lead, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-32">
      <div
        className={cn(
          CONTAINER,
          "flex flex-col items-center gap-5 text-center",
        )}
      >
        <h2 id={`${id}-title`} className={cn(H2, "max-w-4xl")}>
          {title}
        </h2>
        <Doodle
          name="underline"
          draw="view"
          strokeWidth={3}
          className="-mt-1 h-4 w-48 text-underline sm:w-72"
        />
        {lead && <p className={cn(LEAD, "max-w-2xl")}>{lead}</p>}
      </div>
      <div className={cn(CONTAINER, "mt-12 md:mt-16")}>{children}</div>
    </section>
  );
}
