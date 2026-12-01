import { useState, type FormEvent } from "react";
import { NEWSLETTER_URL } from "~/app/_constants/site";
import { ChevronsRightIcon } from "~/components/icons";
import { STAY_TUNED } from "~/app/landing/_constants/landing-copy";
import { BUTTON_PRIMARY, FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Doodle from "../doodle";
import Section from "../section";

// Without JavaScript this is a plain POST to Kit (which shows Kit's success page);
// with it, we submit in the background so the visitor stays on the page.
export default function StayTuned() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "failed"
  >("idle");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      // Kit allows cross-origin posts and answers `{ status: "success" | "failed" }`.
      const response = await fetch(NEWSLETTER_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = (await response.json()) as { status?: string };
      if (result.status !== "success") throw new Error(result.status);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Section id="stay-tuned" title={STAY_TUNED.title}>
      <div className="relative mx-auto max-w-xl">
        <Doodle
          name="sparkle"
          draw="view"
          strokeWidth={2.5}
          className="absolute -top-8 -right-2 w-12 text-gray-300 sm:-right-10 sm:w-16"
        />
        <form
          action={NEWSLETTER_URL}
          method="post"
          onSubmit={subscribe}
          className="flex flex-col gap-4 rounded-[2rem] bg-[image:var(--gradient-signup)] p-6 text-gray-50 sm:p-10"
        >
          <p className="mb-2 text-lg leading-relaxed text-gray-50">
            {STAY_TUNED.lead}
          </p>
          <label htmlFor="newsletter-email" className="text-left font-semibold">
            {STAY_TUNED.label}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              name="email_address"
              autoComplete="email"
              required
              placeholder={STAY_TUNED.placeholder}
              className={cn(
                FOCUS_RING,
                "h-13 min-w-0 rounded-full sm:flex-1 border border-white/40 bg-white/12 px-5 text-base text-gray-50 placeholder:text-gray-100",
              )}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className={cn(BUTTON_PRIMARY, "h-13 text-base")}
            >
              {status === "sending" ? STAY_TUNED.sending : STAY_TUNED.cta}
              <ChevronsRightIcon />
            </button>
          </div>
          {/* The note sits in the live region so the result replaces it instead of adding a line. */}
          <output className="block text-sm leading-relaxed text-gray-100">
            {status === "success"
              ? STAY_TUNED.success
              : status === "failed"
                ? STAY_TUNED.failed
                : STAY_TUNED.note}
          </output>
        </form>
      </div>
    </Section>
  );
}
