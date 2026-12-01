import Doodle from "../doodle";
import { ICON_INKS } from "./constants";
import type { IconColumnsProps } from "./types";

export default function IconColumns({ items }: IconColumnsProps) {
  return (
    <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="flex flex-col items-center gap-4 text-center"
        >
          <Doodle
            name={item.icon}
            draw="view"
            strokeWidth={2.5}
            className={`h-16 w-16 ${ICON_INKS[index % ICON_INKS.length]}`}
          />
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
            {item.title}
          </h3>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
