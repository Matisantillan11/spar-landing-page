import { CHECKOUT_URL, PRICE } from "~/app/_constants/site";
import { CheckIcon, ChevronsRightIcon } from "~/components/icons";
import { PRICING } from "~/app/landing/_constants/landing-copy";
import { BUTTON_PRIMARY, TAG } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Doodle from "../doodle";
import Section from "../section";

export default function Pricing() {
  return (
    <Section id="pricing" title={PRICING.title} lead={PRICING.lead}>
      <div className="relative mx-auto max-w-xl">
        <Doodle
          name="sparkle"
          draw="view"
          strokeWidth={2.5}
          className="absolute -top-8 -right-2 w-12 text-gray-300 sm:-right-10 sm:w-16"
        />
        <div className="flex flex-col gap-8 rounded-[2rem] bg-[image:var(--gradient-pricing)] p-6 text-gray-50 sm:p-10">
          <div className="flex flex-col gap-3">
            <h3 className={TAG}>{PRICING.plan}</h3>
            {PRICE ? (
              <p className="flex items-baseline gap-2">
                <span className="font-display text-6xl font-bold tracking-[-0.04em] tabular-nums">
                  {PRICE}
                </span>
                <span className="text-gray-100">{PRICING.period}</span>
              </p>
            ) : null}
            <p className="text-gray-100">{PRICING.billing}</p>
          </div>
          <ul className="flex flex-col gap-3.5">
            {PRICING.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-lg leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gray-50 text-gray-950"
                >
                  <CheckIcon size={12} strokeWidth={3.5} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={CHECKOUT_URL}
            className={cn(BUTTON_PRIMARY, "h-13 w-full text-base")}
          >
            {PRICING.cta}
            <ChevronsRightIcon />
          </a>
        </div>
        <p className="mt-5 text-center text-sm leading-relaxed text-muted-foreground">
          {PRICING.note}
        </p>
      </div>
    </Section>
  );
}
