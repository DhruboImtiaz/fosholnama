"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Factory,
  Handshake,
  Sprout,
  Store,
  Users,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { commodities, locations } from "@/data/commodities";
import type { CommodityId, UserRole } from "@/types";
import { cn } from "@/lib/utils";

const roles: {
  id: UserRole;
  icon: typeof Sprout;
  en: string;
  bn: string;
}[] = [
  { id: "farmer", icon: Sprout, en: "Farmer", bn: "কৃষক" },
  { id: "trader", icon: Handshake, en: "Agricultural trader", bn: "কৃষি ব্যবসায়ী" },
  { id: "mill", icon: Factory, en: "Rice mill operator", bn: "রাইস মিল অপারেটর" },
  { id: "wholesaler", icon: Store, en: "Wholesaler", bn: "পাইকারি বিক্রেতা" },
  { id: "cooperative", icon: Users, en: "Agricultural cooperative", bn: "কৃষি সমবায়" },
];

const steps = ["language", "role", "commodity", "location", "welcome"] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const { language, setLanguage, onboarding, setOnboarding, setPrefs, t, bn, digits } =
    useI18n();
  const o = t.onboarding;
  const [step, setStep] = useState(0);
  const [division, setDivision] = useState(locations[0]?.division ?? "");
  const [districtId, setDistrictId] = useState(
    locations[0]?.districts[0]?.id ?? "",
  );

  const current = steps[step];
  const selectedDivision = locations.find((l) => l.division === division);
  const selectedDistrict = selectedDivision?.districts.find(
    (d) => d.id === districtId,
  );

  const canContinue =
    current === "language" ||
    current === "welcome" ||
    (current === "role" && !!onboarding.role) ||
    (current === "commodity" && !!onboarding.commodity) ||
    (current === "location" && !!districtId);

  const finish = useCallback(() => {
    const district = locations
      .flatMap((l) => l.districts.map((d) => ({ ...d, division: l.division })))
      .find((d) => d.id === districtId);

    setOnboarding({
      completed: true,
      division,
      district: district?.nameEn ?? null,
    });
    if (district) {
      setPrefs({
        location: district.nameEn,
        locationBn: district.nameBn,
        role: onboarding.role ?? "trader",
        commodity: onboarding.commodity ?? "milled-rice",
        language,
      });
    }
    router.push("/dashboard");
  }, [
    districtId,
    division,
    language,
    onboarding.commodity,
    onboarding.role,
    router,
    setOnboarding,
    setPrefs,
  ]);

  const next = useCallback(() => {
    if (current === "welcome") {
      finish();
      return;
    }
    if (!canContinue) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }, [canContinue, current, finish]);

  const back = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") next();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, back]);

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="min-h-dvh flex flex-col bg-bg">
      <header className="h-14 border-b border-border bg-surface px-4 sm:px-6 flex items-center justify-between">
        <Logo href="/" />
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard">{t.common.skip}</Link>
        </Button>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl">
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs text-text-secondary mb-2">
              <span>
                {o.stepOf
                  .replace("{current}", digits(step + 1))
                  .replace("{total}", digits(steps.length))}
              </span>
              <span className="tabular">{digits(Math.round(progress))}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full bg-forest rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-soft"
            >
              {current === "language" ? (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight mb-2">
                      {o.chooseLanguage}
                    </h1>
                    <p className="text-sm text-text-secondary font-bn">
                      {o.chooseLanguageBn}
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { id: "bn" as const, label: "বাংলা", sub: o.bengaliSub },
                      { id: "en" as const, label: "English", sub: o.englishSub },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setLanguage(opt.id);
                          setOnboarding({ language: opt.id });
                        }}
                        className={cn(
                          "rounded-xl border p-5 text-left transition-all duration-150",
                          language === opt.id
                            ? "border-forest bg-accent-light ring-2 ring-forest/20"
                            : "border-border hover:border-accent/40",
                        )}
                      >
                        <p
                          className={cn(
                            "text-lg font-semibold",
                            opt.id === "bn" && "font-bn",
                          )}
                        >
                          {opt.label}
                        </p>
                        <p className="text-xs text-text-secondary mt-1">
                          {opt.sub}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {current === "role" ? (
                <div className="space-y-6">
                  <div>
                    <h1
                      className={cn(
                        "text-2xl font-semibold tracking-tight mb-2",
                        language === "bn" && "font-bn",
                      )}
                    >
                      {o.roleTitle}
                    </h1>
                    <p className="text-sm text-text-secondary">
                      {o.roleSub}
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {roles.map((role) => {
                      const Icon = role.icon;
                      const active = onboarding.role === role.id;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setOnboarding({ role: role.id })}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150",
                            active
                              ? "border-forest bg-accent-light"
                              : "border-border hover:bg-bg",
                          )}
                        >
                          <span className="size-10 rounded-lg bg-surface border border-border flex items-center justify-center text-forest">
                            <Icon className="size-4" />
                          </span>
                          <span
                            className={cn(
                              "flex-1 font-medium",
                              language === "bn" && "font-bn",
                            )}
                          >
                            {language === "bn" ? role.bn : role.en}
                          </span>
                          {active ? (
                            <Check className="size-4 text-forest" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {current === "commodity" ? (
                <div className="space-y-6">
                  <div>
                    <h1
                      className={cn(
                        "text-2xl font-semibold tracking-tight mb-2",
                        language === "bn" && "font-bn",
                      )}
                    >
                      {o.commodityTitle}
                    </h1>
                    <p className="text-sm text-text-secondary">
                      {o.commoditySub}
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {commodities.map((c) => {
                      const active = onboarding.commodity === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={!c.demoReady}
                          onClick={() =>
                            setOnboarding({
                              commodity: c.id as CommodityId,
                            })
                          }
                          className={cn(
                            "rounded-xl border px-4 py-3.5 text-left transition-all duration-150",
                            active
                              ? "border-forest bg-accent-light"
                              : "border-border",
                            !c.demoReady && "opacity-55 cursor-not-allowed",
                          )}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p
                              className={cn(
                                "font-medium",
                                language === "bn" && "font-bn",
                              )}
                            >
                              {language === "bn" ? c.nameBn : c.nameEn}
                            </p>
                            {!c.demoReady ? (
                              <span className="text-[11px] text-text-secondary">
                                {o.comingSoon}
                              </span>
                            ) : (
                              <span className="text-[11px] text-success font-medium">
                                {o.demoReady}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-text-secondary mt-1">
                            {language === "bn"
                              ? c.descriptionBn
                              : c.descriptionEn}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {current === "location" ? (
                <div className="space-y-6">
                  <div>
                    <h1
                      className={cn(
                        "text-2xl font-semibold tracking-tight mb-2",
                        language === "bn" && "font-bn",
                      )}
                    >
                      {o.locationTitle}
                    </h1>
                    <p className="text-sm text-text-secondary">
                      {o.locationSub}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-text-secondary">
                        {o.division}
                      </span>
                      <select
                        className="w-full h-11 rounded-lg border border-border bg-surface px-3 text-sm"
                        value={division}
                        onChange={(e) => {
                          setDivision(e.target.value);
                          const nextDiv = locations.find(
                            (l) => l.division === e.target.value,
                          );
                          setDistrictId(nextDiv?.districts[0]?.id ?? "");
                        }}
                      >
                        {locations.map((l) => (
                          <option key={l.division} value={l.division}>
                            {language === "bn" ? l.divisionBn : l.division}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-text-secondary">
                        {o.district}
                      </span>
                      <select
                        className="w-full h-11 rounded-lg border border-border bg-surface px-3 text-sm"
                        value={districtId}
                        onChange={(e) => setDistrictId(e.target.value)}
                      >
                        {selectedDivision?.districts.map((d) => (
                          <option key={d.id} value={d.id}>
                            {language === "bn" ? d.nameBn : d.nameEn}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              ) : null}

              {current === "welcome" ? (
                <div className="space-y-6 text-center py-4">
                  <div className="mx-auto size-14 rounded-2xl bg-accent-light text-forest flex items-center justify-center">
                    <Building2 className="size-6" />
                  </div>
                  <div>
                    <h1
                      className={cn(
                        "text-2xl sm:text-3xl font-semibold tracking-tight mb-3",
                        language === "bn" && "font-bn",
                      )}
                    >
                      {bn ? o.welcomeTitleBn : o.welcomeTitle}
                    </h1>
                    <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
                      {(bn ? o.welcomeBodyBn : o.welcomeBody)
                        .replace(
                          "{role}",
                          onboarding.role ? t.roles[onboarding.role] : t.roles.trader,
                        )
                        .replace(
                          "{location}",
                          bn
                            ? (selectedDistrict?.nameBn ?? "বাংলাদেশ")
                            : (selectedDistrict?.nameEn ?? "Bangladesh"),
                        )}
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg border border-border px-4 py-3 text-xs text-text-secondary">
                    {bn ? t.taglineBn : `${o.welcomeTagline} · ${t.taglineBn}`}
                  </div>
                </div>
              ) : null}

              <div className="mt-8 flex items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={back}
                  disabled={step === 0}
                >
                  <ArrowLeft className="size-4" />
                  {t.common.back}
                </Button>
                <Button type="button" onClick={next} disabled={!canContinue}>
                  {current === "welcome" ? o.enterDashboard : t.common.continue}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
