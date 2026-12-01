import { STEPS } from "~/app/landing/_constants/landing-copy";
import Doodle from "../doodle";
import Section from "../section";

export default function Steps() {
  return (
    <Section id="how-it-works" title={STEPS.title}>
      <ol className="grid gap-14 md:grid-cols-3 md:gap-10">
        {STEPS.items.map((step, index) => (
          <li
            key={step.title}
            className="relative flex flex-col items-center gap-4 text-center"
          >
            <span className="relative grid size-20 place-items-center font-display text-3xl font-bold">
              <Doodle
                name="ring"
                draw="view"
                strokeWidth={2.5}
                className="absolute inset-0 size-full rotate-6 text-mark-1"
              />
              <span className="sr-only">Step </span>
              {index + 1}
            </span>
            {index < STEPS.items.length - 1 && (
              <Doodle
                name="arrow"
                draw="view"
                strokeWidth={2.5}
                className="absolute top-4 left-[calc(50%+3.5rem)] hidden w-[calc(100%-7rem)] max-w-36 text-gray-500 md:block"
              />
            )}
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
              {step.title}
            </h3>
            {step.command && (
              <code className="rounded-full border border-gray-800 bg-card px-3.5 py-1.5 font-mono text-sm break-all">
                {step.command}
              </code>
            )}
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
