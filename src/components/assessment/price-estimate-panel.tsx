"use client";

import { useMemo, useState } from "react";
import { Droplets, Info } from "lucide-react";
import type { Assessment } from "@/types";
import { useI18n } from "@/hooks/use-i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export function PriceEstimatePanel({
  assessment,
  language,
}: {
  assessment: Assessment;
  language: "en" | "bn";
}) {
  const { t, bdt, pct, kg, tr } = useI18n();
  const [quantityKg, setQuantityKg] = useState(500);
  const [moisturePct, setMoisturePct] = useState("12.5");

  const midPrice =
    (assessment.price.indicativeMin + assessment.price.indicativeMax) / 2;
  const lotValue = useMemo(() => midPrice * quantityKg, [midPrice, quantityKg]);

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className={language === "bn" ? "font-bn" : undefined}>
            {t.assess.indicativePrice}
          </CardTitle>
          <p className="text-sm text-text-secondary mt-1">
            {language === "bn"
              ? tr(
                  `Region: ${assessment.price.region}`,
                  `অঞ্চল: ${assessment.locationBn} · ${assessment.price.region}`,
                )
              : `Region: ${assessment.price.region}`}
          </p>
        </div>
        <Badge variant="outline">{t.common.simulated}</Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <MetricBlock
            label={tr("Reference / kg", "সূচক মূল্য/কেজি")}
            value={bdt(assessment.price.referencePricePerKg)}
          />
          <MetricBlock
            label={tr("Quality adj.", "মান সমন্বয়")}
            value={pct(assessment.price.qualityAdjustmentPct)}
          />
          <MetricBlock
            label={tr("Indicative range", "পরিসীমা")}
            value={`${bdt(assessment.price.indicativeMin)} – ${bdt(assessment.price.indicativeMax)}`}
          />
        </div>
        <div>
          <QuantityLabel language={language} quantityKg={quantityKg} kg={kg} tr={tr} />
          <Slider
            value={[quantityKg]}
            min={50}
            max={5000}
            step={50}
            onValueChange={([v]) => setQuantityKg(v)}
            className="mt-3"
          />
          <p className="mt-3 text-lg font-semibold tabular">
            {tr("Est. lot value: ", "আনুমানিক লট মূল্য: ")}
            {bdt(lotValue)}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-accent-light/50 p-4 space-y-3">
          <PriceLimitations language={language} tr={tr} />
          <label className="block text-sm">
            <span className={`flex items-center gap-2 text-text-secondary mb-1.5 ${language === "bn" ? "font-bn" : ""}`}>
              <Droplets className="size-4" />
              {tr("Manual moisture (%)", "ম্যানুয়াল আর্দ্রতা (%)")}
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={moisturePct}
              onChange={(e) => setMoisturePct(e.target.value)}
              className="w-full max-w-xs rounded-lg border border-border bg-surface px-3 py-2 text-sm tabular"
            />
            <span className="text-xs text-text-secondary mt-1 block">
              {tr(
                "Demo: handwritten value without calibrated sensor.",
                "ডেমো: সেন্সর ছাড়া হাতে-লেখা মান।",
              )}
            </span>
          </label>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-xs text-text-secondary">{label}</p>
      <p className="text-lg font-semibold tabular mt-1">{value}</p>
    </div>
  );
}

function QuantityLabel({
  language,
  quantityKg,
  kg,
  tr,
}: {
  language: "en" | "bn";
  quantityKg: number;
  kg: (value: number) => string;
  tr: (en: string, bn: string) => string;
}) {
  return (
    <div className="flex justify-between text-sm">
      <span className={language === "bn" ? "font-bn" : undefined}>
        {tr("Quantity (kg)", "পরিমাণ (কেজি)")}
      </span>
      <span className="font-medium tabular">{kg(quantityKg)}</span>
    </div>
  );
}

function PriceLimitations({
  language,
  tr,
}: {
  language: "en" | "bn";
  tr: (en: string, bn: string) => string;
}) {
  return (
    <div className="flex gap-2 text-sm text-text-secondary">
      <Info className="size-4 shrink-0 mt-0.5" />
      <p className={language === "bn" ? "font-bn" : undefined}>
        {tr(
          "Limitations: demo pricing is not live market rates; moisture curl, and logistics risk are not modelled.",
          "সীমাবদ্ধতা: ডেমো মূল্য বাজারের লাইভ হার নয়; আর্দ্রতা, কঁকড়ানো ও পরিবহন ঝুঁকি অনুমানে নেই।",
        )}
      </p>
    </div>
  );
}