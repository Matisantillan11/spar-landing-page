import { FAQ } from "~/app/landing/_constants/landing-copy";
import { FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Section from "../section";

export default function Faq() {
  return (
    <Section id="faq" title={FAQ.title}>
      <div className="mx-auto max-w-3xl border-t border-border">
        {FAQ.items.map((item) => (
          <details key={item.question} className="group border-b border-border">
            <summary
              className={cn(
                "flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-6 font-display text-lg font-semibold tracking-[-0.01em] sm:text-xl [&::-webkit-details-marker]:hidden",
                FOCUS_RING,
              )}
            >
              {item.question}
              <span
                aria-hidden="true"
                className="relative grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-open:border-mark-1 group-open:bg-mark-1 group-open:text-gray-950 motion-reduce:transition-none"
              >
                <span className="relative size-3 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
                </span>
              </span>
            </summary>
            <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
