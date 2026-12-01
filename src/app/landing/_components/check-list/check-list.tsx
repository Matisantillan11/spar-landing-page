import { CheckIcon } from "~/components/icons";
import type { CheckListProps } from "./types";

export default function CheckList({ label, items }: CheckListProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-display text-sm font-semibold text-gray-50">{label}</p>
      <ul aria-label={label} className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-gray-200">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-pass text-gray-950"
            >
              <CheckIcon size={12} strokeWidth={3.5} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
