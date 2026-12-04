"use client";

import Link from "next/link";
import { Bell, Menu, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { commodities } from "@/data/commodities";

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  const { t, prefs, bn, language } = useI18n();
  const commodity = commodities.find((c) => c.id === prefs.commodity);

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            className="lg:hidden size-9 rounded-lg border border-border inline-flex items-center justify-center"
            onClick={onMenu}
            aria-label={t.shell.openNavMenu}
          >
            <Menu className="size-4" />
          </button>
          <div className="min-w-0">
            <p
              className={`text-sm font-medium text-text truncate ${bn ? "font-bn" : ""}`}
              suppressHydrationWarning
            >
              {bn
                ? `${t.dashboard.greeting} — ${t.roles[prefs.role]}`
                : `${t.dashboard.greeting}, ${t.roles[prefs.role]}`}
            </p>
            <p
              className="text-xs text-text-secondary truncate"
              suppressHydrationWarning
            >
              {bn ? prefs.locationBn : prefs.location}
              {" · "}
              {bn ? commodity?.nameBn : commodity?.nameEn}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden sm:inline-flex size-9 items-center justify-center rounded-lg border border-border text-text-secondary hover:bg-accent-light"
            aria-label={t.shell.notificationsPreview}
          >
            <Bell className="size-4" />
          </button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/assess">
              <Plus className="size-4" />
              {t.common.newAssessment}
            </Link>
          </Button>
          <Button asChild size="icon" className="sm:hidden">
            <Link href="/assess" aria-label={t.common.newAssessment}>
              <Plus className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
