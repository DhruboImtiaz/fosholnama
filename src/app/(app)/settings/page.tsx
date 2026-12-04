"use client";

import { motion } from "motion/react";
import { Bell, Globe, MapPin, Moon, User, Wheat } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { commodities, locations } from "@/data/commodities";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";
import type { CommodityId, ThemeMode, UserRole } from "@/types";

const roles: UserRole[] = ["farmer", "trader", "mill", "wholesaler", "cooperative"];

export default function SettingsPage() {
  const { prefs, setPrefs, setLanguage, setTheme, t, bn } = useI18n();
  const s = t.settings;
  const sh = t.shell;

  const allDistricts = locations.flatMap((d) =>
    d.districts.map((dist) => ({
      ...dist,
      divisionBn: d.divisionBn,
      division: d.division,
    })),
  );

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.settings}
        description={s.pageDescription}
        actions={
          <Button
            size="sm"
            onClick={() => {
              /* persisted via context effect */
            }}
          >
            {t.common.save}
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-2 max-w-4xl">
        <SettingsCard
          icon={User}
          title={s.profileTitle}
          description={s.profileDescription}
        >
          <label className="block text-sm text-text-secondary mb-1.5">{s.roleLabel}</label>
          <select
            value={prefs.role}
            onChange={(e) => setPrefs({ role: e.target.value as UserRole })}
            className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {t.roles[r]}
              </option>
            ))}
          </select>
          <p className="mt-3 text-xs text-text-secondary">
            {s.regionLabel}{" "}
            <span className="font-medium text-text">
              {bn ? prefs.locationBn : prefs.location}
            </span>
          </p>
        </SettingsCard>

        <SettingsCard
          icon={Globe}
          title={t.common.language}
          description={s.languageDescription}
        >
          <div className="flex gap-2">
            {(["en", "bn"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={cn(
                  "flex-1 h-10 rounded-lg border text-sm font-medium transition-colors",
                  prefs.language === lang
                    ? "border-forest bg-accent-light text-forest"
                    : "border-border bg-bg text-text-secondary",
                )}
              >
                {lang === "en" ? "English" : "বাংলা"}
              </button>
            ))}
          </div>
        </SettingsCard>

        <SettingsCard
          icon={Moon}
          title={s.themeTitle}
          description={s.themeDescription}
        >
          <select
            value={prefs.theme}
            onChange={(e) => setTheme(e.target.value as ThemeMode)}
            className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm"
          >
            <option value="light">{t.common.lightMode}</option>
            <option value="dark">{t.common.darkMode}</option>
            <option value="system">{sh.systemTheme}</option>
          </select>
        </SettingsCard>

        <SettingsCard
          icon={MapPin}
          title={s.regionTitle}
          description={s.regionDescription}
        >
          <select
            value={allDistricts.find((d) => d.nameEn === prefs.location)?.id ?? "naogaon"}
            onChange={(e) => {
              const dist = allDistricts.find((d) => d.id === e.target.value);
              if (dist) setPrefs({ location: dist.nameEn, locationBn: dist.nameBn });
            }}
            className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm"
          >
            {allDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {bn ? d.nameBn : d.nameEn}
              </option>
            ))}
          </select>
        </SettingsCard>

        <SettingsCard
          icon={Wheat}
          title={s.commodityTitle}
          description={s.commodityDescription}
        >
          <select
            value={prefs.commodity}
            onChange={(e) => setPrefs({ commodity: e.target.value as CommodityId })}
            className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm"
          >
            {commodities.map((c) => (
              <option key={c.id} value={c.id} disabled={!c.demoReady}>
                {bn ? c.nameBn : c.nameEn}
              </option>
            ))}
          </select>
        </SettingsCard>

        <SettingsCard
          icon={Bell}
          title={s.notificationsTitle}
          description={s.notificationsDescription}
        >
          <ToggleRow
            label={s.marketAlerts}
            checked={prefs.notifications.marketAlerts}
            onChange={(v) =>
              setPrefs({ notifications: { ...prefs.notifications, marketAlerts: v } })
            }
          />
          <ToggleRow
            label={s.assessmentReminders}
            checked={prefs.notifications.assessmentReminders}
            onChange={(v) =>
              setPrefs({ notifications: { ...prefs.notifications, assessmentReminders: v } })
            }
          />
          <ToggleRow
            label={s.procurementUpdates}
            checked={prefs.notifications.procurementUpdates}
            onChange={(v) =>
              setPrefs({ notifications: { ...prefs.notifications, procurementUpdates: v } })
            }
          />
        </SettingsCard>

        <SettingsCard
          icon={User}
          title={s.accessibilityTitle}
          description={s.accessibilityDescription}
        >
          <ToggleRow
            label={s.reduceMotion}
            checked={prefs.accessibility.reduceMotion}
            onChange={(v) =>
              setPrefs({ accessibility: { ...prefs.accessibility, reduceMotion: v } })
            }
          />
          <ToggleRow
            label={s.largerText}
            checked={prefs.accessibility.largerText}
            onChange={(v) =>
              setPrefs({ accessibility: { ...prefs.accessibility, largerText: v } })
            }
          />
        </SettingsCard>
      </div>
    </div>
  );
}

function SettingsCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof User;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Icon className="size-4 text-forest" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">{children}</CardContent>
      </Card>
    </motion.div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 py-1 text-sm">
      <span className="text-text">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-10 rounded-full border border-border shrink-0 transition-colors",
          checked ? "bg-forest" : "bg-accent-light",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </button>
    </label>
  );
}