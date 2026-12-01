import type { PillListProps } from "./types";

export default function PillList({ label, items }: PillListProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-display text-sm font-semibold text-gray-50">{label}</p>
      <ul aria-label={label} className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-white/15 px-3 py-1 text-sm text-gray-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
