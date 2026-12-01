import { CheckIcon } from "~/components/icons";
import { SESSION } from "~/app/landing/_constants/landing-copy";

export default function AgentSession() {
  return (
    <figure
      aria-label={SESSION.label}
      className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_0_1px_rgb(255_255_255/0.04)]"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-gray-800" />
          <span className="size-2.5 rounded-full bg-gray-800" />
          <span className="size-2.5 rounded-full bg-gray-800" />
        </span>
        <figcaption className="ml-2 truncate font-mono text-xs text-gray-500">
          {SESSION.title}
        </figcaption>
      </div>
      <div className="flex flex-col gap-4 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
        <p className="text-foreground">
          <span aria-hidden="true" className="mr-2 text-gray-500">
            ›
          </span>
          {SESSION.prompt}
        </p>
        <ul className="flex flex-col gap-1.5 text-muted-foreground">
          {SESSION.steps.map((step) => (
            <li key={step.text} className="flex gap-3">
              <span className="w-12 shrink-0 text-gray-500">{step.mark}</span>
              <span className="min-w-0 break-words">{step.text}</span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-4 text-muted-foreground">
          {SESSION.checks.map((check) => (
            <li key={check} className="flex items-center gap-1.5">
              <CheckIcon size={14} className="text-foreground" />
              <span>
                <span className="sr-only">passed: </span>
                {check}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-foreground">
          {SESSION.done}
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-foreground animate-[blink_1.1s_steps(1)_infinite] motion-reduce:animate-none"
          />
        </p>
      </div>
    </figure>
  );
}
