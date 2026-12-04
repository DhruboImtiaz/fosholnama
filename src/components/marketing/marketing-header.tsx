"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

const navHrefs = ["/about", "/pricing", "/hardware"] as const;

export function MarketingHeader() {
  const { language, setLanguage, t, bn } = useI18n();
  const m = t.marketing;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = !scrolled && !open;
  const navLabels = [t.nav.about, m.navPricing, t.nav.hardware] as const;

  return (
    <header
      suppressHydrationWarning
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border/80 bg-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-bg/80",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Logo
          href="/"
          inverted={overHero}
          className={cn("shrink-0", overHero && "text-white")}
        />

        <nav
          className={`hidden items-center gap-1 md:flex ${bn ? "font-bn" : ""}`}
          aria-label="Primary"
        >
          {navHrefs.map((href, i) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm transition-colors",
                overHero
                  ? "text-white/75 hover:bg-white/10 hover:text-white"
                  : "text-text-secondary hover:bg-accent-light hover:text-text",
              )}
            >
              {navLabels[i]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "bn" : "en")}
            className={cn(
              "rounded-lg px-3 py-2 text-xs font-medium transition-colors",
              overHero
                ? "text-white/75 hover:bg-white/10 hover:text-white"
                : "text-text-secondary hover:bg-accent-light hover:text-text",
            )}
            aria-label="Toggle language"
          >
            {language === "en" ? "বাংলা" : "ইংরেজি"}
          </button>
          <Button
            variant={overHero ? "ghost" : "ghost"}
            size="sm"
            className={cn(
              bn && "font-bn",
              overHero && "text-white/85 hover:bg-white/10 hover:text-white",
            )}
            asChild
          >
            <Link href="/dashboard">{m.dashboard}</Link>
          </Button>
          <Button
            size="sm"
            variant={overHero ? "gold" : "default"}
            className={bn ? "font-bn" : ""}
            asChild
          >
            <Link href="/onboarding">{m.getStarted}</Link>
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-lg md:hidden",
            overHero ? "text-white" : "text-text",
          )}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? m.closeMenu : m.openMenu}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-border/80 bg-surface md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav
          className={`flex flex-col gap-1 px-5 py-4 ${bn ? "font-bn" : ""}`}
          aria-label="Mobile"
        >
          {navHrefs.map((href, i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-accent-light"
            >
              {navLabels[i]}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "bn" : "en")}
            className="rounded-lg px-3 py-2.5 text-left text-sm text-text-secondary hover:bg-accent-light"
          >
            {language === "en" ? "বাংলা" : "ইংরেজি"}
          </button>
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="outline" asChild>
              <Link href="/dashboard" onClick={() => setOpen(false)}>
                {m.dashboard}
              </Link>
            </Button>
            <Button asChild>
              <Link href="/onboarding" onClick={() => setOpen(false)}>
                {m.getStarted}
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
