import { CheckIcon } from "~/components/icons";
import { SWATCH_FILLS } from "./constants";
import type { SwatchesProps } from "./types";

export default function Swatches({ label, names, pass }: SwatchesProps) {
  return (
    <ul aria-label={label} className="grid grid-cols-5 gap-2 sm:gap-3">
      {names.map((name, index) => (
        <li key={name} className="flex min-w-0 flex-col gap-2">
          <span
            aria-hidden="true"
            className={`aspect-square rounded-xl ${SWATCH_FILLS[index]}`}
          />
          <span className="truncate text-xs text-gray-300">{name}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-pass">
            <CheckIcon size={12} strokeWidth={3} />
            {pass}
          </span>
        </li>
      ))}
    </ul>
  );
}
