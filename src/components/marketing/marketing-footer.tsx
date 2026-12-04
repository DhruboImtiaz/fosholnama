"use client";

import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { useI18n } from "@/hooks/use-i18n";

const footerHrefs = [
  "#about",
  "/assess",
  "/pricing",
  "/hardware",
  "/onboarding",
] as const;

export function MarketingFooter() {
  const { t, bn, digits } = useI18n();
  const m = t.marketing;
  const year = digits(new Date().getFullYear());

  const footerLabels = [
    m.footerAbout,
    m.footerDemoAssessment,
    m.navPricing,
    t.nav.hardware,
    m.footerOnboarding,
  ] as const;

  return (
    <footer className={`border-t border-border bg-surface ${bn ? "font-bn" : ""}`}>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Logo href="/" />
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              {m.footerBlurb}
            </p>
          </div>
          <nav
            className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-1 sm:text-right"
            aria-label="Footer"
          >
            {footerHrefs.map((href, i) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-text-secondary transition-colors hover:text-text"
              >
                {footerLabels[i]}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-8 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Aethermind. {m.footerRights}
          </p>
          <p className="max-w-xl text-pretty">{m.footerDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}