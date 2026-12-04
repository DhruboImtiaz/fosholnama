"use client";

import type { Assessment } from "@/types";
import { useI18n } from "@/hooks/use-i18n";
import { cn, formatGradeShort } from "@/lib/utils";

type RowKey =
  | "wholeGrainPct"
  | "brokenGrainPct"
  | "impurityPct"
  | "discolourationPct"
  | "averageLengthMm"
  | "indicativeMid";

function midPrice(a: Assessment) {
  return (a.price.indicativeMin + a.price.indicativeMax) / 2;
}

function metricValue(a: Assessment, key: RowKey): number {
  switch (key) {
    case "wholeGrainPct":
      return a.metrics.wholeGrainPct;
    case "brokenGrainPct":
      return a.metrics.brokenGrainPct;
    case "impurityPct":
      return a.metrics.impurityPct;
    case "discolourationPct":
      return a.metrics.discolourationPct;
    case "averageLengthMm":
      return a.measurements.averageLengthMm;
    case "indicativeMid":
      return midPrice(a);
  }
}

const ROWS: { key: RowKey; en: string; bn: string; higherBetter: boolean }[] = [
  { key: "wholeGrainPct", en: "Whole grain", bn: "অখণ্ড দানা", higherBetter: true },
  { key: "brokenGrainPct", en: "Broken grain", bn: "ভাঙা দানা", higherBetter: false },
  { key: "impurityPct", en: "Impurities", bn: "অপদ্রব্য", higherBetter: false },
  { key: "discolourationPct", en: "Discolouration", bn: "বিবর্ণতা", higherBetter: false },
  { key: "averageLengthMm", en: "Avg. length", bn: "গড় দৈর্ঘ্য", higherBetter: true },
  { key: "indicativeMid", en: "Indicative mid price", bn: "নির্দেশক মধ্য মূল্য", higherBetter: true },
];

export function CompareTable({
  assessments,
  language,
}: {
  assessments: Assessment[];
  language: "en" | "bn";
}) {
  const { t, pct, mm, bdt, digits, tr } = useI18n();

  const formatRow = (key: RowKey, value: number) => {
    if (key === "averageLengthMm") return mm(value);
    if (key === "indicativeMid") return bdt(value);
    return pct(value);
  };

  const formatDelta = (key: RowKey, delta: number) => {
    const sign = delta > 0 ? "+" : delta < 0 ? "-" : "";
    const magnitude = Math.abs(delta);
    if (key === "averageLengthMm") return `${sign}${mm(magnitude)}`;
    return `${sign}${pct(magnitude)}`;
  };

  if (assessments.length < 2) return null;

  const baseline = assessments[0];

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-accent-light/60">
            <th className="p-3 text-left font-medium text-text-secondary">
              {t.compare.metric}
            </th>
            {assessments.map((a) => (
              <th key={a.id} className="p-3 text-left font-medium">
                <span className="block font-mono text-xs text-text-secondary">
                  {digits(a.id)}
                </span>
                <GradeBadgeInline grade={a.metrics.grade} language={language} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => {
            const values = assessments.map((a) => metricValue(a, row.key));
            const best = row.higherBetter
              ? Math.max(...values)
              : Math.min(...values);
            const worst = row.higherBetter
              ? Math.min(...values)
              : Math.max(...values);
            const baseVal = metricValue(baseline, row.key);

            return (
              <tr key={row.key} className="border-b border-border/70 last:border-0">
                <td className={`p-3 text-text-secondary ${language === "bn" ? "font-bn" : ""}`}>
                  {language === "bn" ? row.bn : row.en}
                </td>
                {assessments.map((a, i) => {
                  const val = values[i];
                  const highlight =
                    assessments.length > 1 && val === best && best !== worst
                      ? "good"
                      : val === worst && best !== worst
                        ? "bad"
                        : null;
                  const delta = i > 0 ? val - baseVal : null;

                  return (
                    <td
                      key={a.id}
                      className={cn(
                        "p-3 tabular font-medium",
                        highlight === "good" && "bg-success/8 text-success",
                        highlight === "bad" && "bg-error/8 text-error",
                      )}
                    >
                      {formatRow(row.key, val)}
                      {delta !== null && row.key !== "indicativeMid" ? (
                        <span className="block text-xs text-text-secondary font-normal">
                          {tr("Δ", "Δ")} {formatDelta(row.key, delta)}
                        </span>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function GradeBadgeInline({
  grade,
  language,
}: {
  grade: Assessment["metrics"]["grade"];
  language: "en" | "bn";
}) {
  return (
    <span className="text-forest font-semibold">
      {formatGradeShort(grade, language)}
    </span>
  );
}