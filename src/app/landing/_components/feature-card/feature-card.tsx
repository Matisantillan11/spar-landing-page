import { TAG } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { FEATURE_TONES } from "./constants";
import type { FeatureCardProps } from "./types";

export default function FeatureCard({
  tag,
  title,
  body,
  tone,
  className,
  children,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col gap-8 overflow-hidden rounded-[2rem] p-6 text-gray-50 sm:p-9",
        FEATURE_TONES[tone],
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <p className={TAG}>{tag}</p>
        <h3 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
          {title}
        </h3>
        <p className="max-w-xl text-lg leading-relaxed text-gray-100">{body}</p>
      </div>
      <div className="mt-auto rounded-2xl border border-white/10 bg-gray-950/85 p-5 sm:p-6">
        {children}
      </div>
    </article>
  );
}
