import { SITE_NAME } from "~/app/_constants/site";
import { FOOTER, NAV } from "~/app/landing/_constants/landing-copy";
import { FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import SparLogo from "../spar-logo";

const LINK = cn(
  "inline-flex min-h-11 items-center rounded-sm transition-colors hover:text-foreground motion-reduce:transition-none",
  FOCUS_RING,
);

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-8 md:flex-row md:items-start md:justify-between lg:px-12">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 font-display text-lg font-bold tracking-tight uppercase">
            <SparLogo className="size-6" />
            {SITE_NAME}
          </p>
          <p className="max-w-xs text-sm text-muted-foreground">
            {FOOTER.tagline}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 text-sm text-muted-foreground">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/llms.txt" className={LINK}>
                {FOOTER.llms}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-10 text-sm text-gray-500 sm:px-8 lg:px-12">
        © {__BUILD_YEAR__} {SITE_NAME}. {FOOTER.rights}
      </p>
    </footer>
  );
}
