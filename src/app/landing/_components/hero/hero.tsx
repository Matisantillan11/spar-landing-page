import { CHECKOUT_URL, CREATE_COMMAND } from "~/app/_constants/site";
import { ChevronsRightIcon } from "~/components/icons";
import { HERO } from "~/app/landing/_constants/landing-copy";
import {
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  CONTAINER,
  LEAD,
} from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import AgentSession from "../agent-session";
import CopyCommand from "../copy-command";
import Doodle from "../doodle";

export default function Hero() {
  // The ring marks the last two words ("the rules."), kept on one line.
  const words = HERO.title.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const marked = words.slice(-2).join(" ");
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 md:pb-24"
    >
      <Doodle
        name="braces"
        draw="load"
        strokeWidth={2.5}
        className="absolute top-60 left-[5%] -z-10 hidden w-28 -rotate-6 text-gray-300 lg:block"
      />
      <Doodle
        name="tick"
        draw="load"
        strokeWidth={3}
        className="absolute top-24 right-4 -z-10 w-11 text-mark-1 sm:top-40 sm:right-[8%] md:w-20"
      />
      <div
        className={cn(
          CONTAINER,
          "flex flex-col items-center gap-7 text-center",
        )}
      >
        <p className="flex items-center gap-2.5 rounded-full border border-gray-800 px-3.5 py-1 text-sm text-gray-200">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-mark-1 shadow-[0_0_10px_2px_var(--color-mark-1)]"
          />
          {HERO.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="max-w-[15ch] font-display text-[clamp(2.75rem,8.4vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.05em] text-balance"
        >
          {lead}{" "}
          <span className="relative inline-block whitespace-nowrap">
            {marked}
            <Doodle
              name="encircle"
              draw="load"
              strokeWidth={3.5}
              className="absolute top-[-2%] left-[-8%] h-[112%] w-[118%] text-mark-1"
            />
          </span>
        </h1>
        <p className={cn(LEAD, "max-w-2xl text-gray-200 sm:text-xl")}>
          {HERO.lead}
        </p>
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href={CHECKOUT_URL}
            className={cn(BUTTON_PRIMARY, "h-13 px-8 text-base")}
          >
            {HERO.primary}
            <ChevronsRightIcon />
          </a>
          <a
            href="#features"
            className={cn(BUTTON_OUTLINE, "h-13 px-8 text-base")}
          >
            {HERO.secondary}
          </a>
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">{HERO.worksWith}</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {HERO.agentNames.map((agent) => (
              <li
                key={agent}
                className="rounded-full border border-gray-800 bg-card px-3.5 py-1.5 font-mono text-[13px] text-gray-200"
              >
                {agent}
              </li>
            ))}
          </ul>
        </div>
        <CopyCommand command={CREATE_COMMAND} label={HERO.commandLabel} />
      </div>
      <div className={cn(CONTAINER, "mt-10 md:mt-14")}>
        <div className="relative rounded-[2rem] bg-[image:var(--gradient-hero)] p-3 sm:p-6 md:p-10">
          <Doodle
            name="code"
            draw="load"
            strokeWidth={2.5}
            className="absolute top-4 left-4 w-10 text-gray-50 sm:top-6 sm:left-6 md:w-14"
          />
          <div className="mx-auto max-w-3xl pt-8 sm:pt-6 md:pt-0">
            <AgentSession />
          </div>
        </div>
      </div>
    </section>
  );
}
