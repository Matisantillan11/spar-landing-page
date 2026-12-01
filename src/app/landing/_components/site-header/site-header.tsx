import { CHECKOUT_URL, SITE_NAME } from "~/app/_constants/site";
import { ChevronsRightIcon } from "~/components/icons";
import { NAV } from "~/app/landing/_constants/landing-copy";
import { BUTTON_PRIMARY, FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import SparLogo from "../spar-logo";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-background/80 backdrop-blur-md">
      <a
        href="#main"
        className={cn(
          "absolute top-3 left-4 z-40 -translate-y-24 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:translate-y-0",
          FOCUS_RING,
        )}
      >
        {NAV.skipLink}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:h-20 sm:px-8 lg:px-12">
        <a
          href="#top"
          className={cn(
            "flex min-h-11 items-center gap-2 rounded-md font-display text-xl font-bold tracking-tight uppercase",
            FOCUS_RING,
          )}
        >
          <SparLogo className="size-8" />
          <span>{SITE_NAME}</span>
          <span className="sr-only">, back to top</span>
        </a>
        <nav aria-label={NAV.label} className="flex items-center gap-10">
          <ul className="hidden items-center gap-9 text-[15px] font-medium md:flex">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "rounded-sm text-gray-200 transition-colors hover:text-foreground motion-reduce:transition-none",
                    FOCUS_RING,
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={CHECKOUT_URL} className={cn(BUTTON_PRIMARY, "px-5")}>
            {NAV.cta}
            <ChevronsRightIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}
