import { CHECKOUT_URL } from "~/app/_constants/site";
import { ChevronsRightIcon } from "~/components/icons";
import { CLOSING } from "~/app/landing/_constants/landing-copy";
import { BUTTON_PRIMARY, CONTAINER } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Doodle from "../doodle";

export default function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      className={cn(CONTAINER, "pb-20 md:pb-32")}
    >
      <div className="relative isolate flex flex-col items-center gap-7 overflow-hidden rounded-[2rem] bg-[image:var(--gradient-closing)] px-6 py-20 text-center text-gray-50 md:py-28">
        <Doodle
          name="checklist"
          draw="view"
          strokeWidth={2.5}
          className="absolute bottom-10 left-10 -z-10 hidden w-24 -rotate-6 text-gray-50/70 sm:block md:w-32"
        />
        <Doodle
          name="code"
          draw="view"
          strokeWidth={2.5}
          className="absolute top-7 right-7 -z-10 w-12 rotate-6 text-gray-50/80 md:top-10 md:right-10 md:w-20"
        />
        <h2
          id="closing-title"
          className="max-w-[16ch] font-display text-[clamp(2.25rem,6.5vw,4.75rem)] leading-[1] font-bold tracking-[-0.045em] text-balance"
        >
          {CLOSING.title}
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-gray-100 sm:text-xl">
          {CLOSING.body}
        </p>
        <a
          href={CHECKOUT_URL}
          className={cn(BUTTON_PRIMARY, "h-13 w-full px-8 text-base sm:w-auto")}
        >
          {CLOSING.cta}
          <ChevronsRightIcon />
        </a>
      </div>
    </section>
  );
}
