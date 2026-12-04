"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobilePrimaryNav } from "@/components/navigation/nav-config";
import { useApp } from "@/context/app-context";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const { t, language } = useApp();

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      aria-label="Primary"
    >
      <ul className="grid grid-cols-5 h-16">
        {mobilePrimaryNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "h-full flex flex-col items-center justify-center gap-1 text-[10px] px-1",
                  active ? "text-forest" : "text-text-secondary",
                  language === "bn" && "font-bn",
                )}
              >
                <Icon className="size-5" aria-hidden />
                <span className="truncate max-w-full">{t.nav[item.labelKey]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
