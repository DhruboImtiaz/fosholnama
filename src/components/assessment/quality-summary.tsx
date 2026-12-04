"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Assessment } from "@/types";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import { GradeBadge } from "@/components/shared/grade-badge";
import { useI18n } from "@/hooks/use-i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QualitySummary({
  assessment,
  language,
}: {
  assessment: Assessment;
  language: "en" | "bn";
}) {
  const { metrics, measurements } = assessment;
  const { t, n, pct, mm, tr } = useI18n();
  const gradeLabel =
    language === "bn" ? metrics.gradeLabelBn : metrics.gradeLabelEn;

  const chartData = [
    {
      key: tr("Whole", "অখণ্ড"),
      value: metrics.wholeGrainPct,
      fill: chartColors.whole,
    },
    {
      key: tr("Broken", "ভাঙা"),
      value: metrics.brokenGrainPct,
      fill: chartColors.broken,
    },
    {
      key: tr("Impurity", "অপদ্রব্য"),
      value: metrics.impurityPct,
      fill: chartColors.impurity,
    },
    {
      key: tr("Discolour", "বিবর্ণ"),
      value: metrics.discolourationPct,
      fill: chartColors.discoloured,
    },
  ];

  const rows = [
    {
      labelEn: "Whole grain",
      labelBn: "অখণ্ড দানা",
      value: pct(metrics.wholeGrainPct),
    },
    {
      labelEn: "Broken grain",
      labelBn: "ভাঙা দানা",
      value: pct(metrics.brokenGrainPct),
    },
    {
      labelEn: "Visible impurities",
      labelBn: "দৃশ্যমান অপদ্রব্য",
      value: pct(metrics.impurityPct),
    },
    {
      labelEn: "Discolouration",
      labelBn: "বিবর্ণতা",
      value: pct(metrics.discolourationPct),
    },
    {
      labelEn: "Avg. length",
      labelBn: "গড় দৈর্ঘ্য",
      value: mm(measurements.averageLengthMm),
    },
    {
      labelEn: "Avg. width",
      labelBn: "গড় প্রস্থ",
      value: mm(measurements.averageWidthMm),
    },
    {
      labelEn: "Grains detected",
      labelBn: "শনাক্ত দানা",
      value: n(measurements.grainCount),
    },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className={language === "bn" ? "font-bn" : undefined}>
            {t.assess.qualitySummary}
          </CardTitle>
          <GradeBadge grade={metrics.grade} label={gradeLabel} />
        </CardHeader>
        <CardContent>
          <dl className="space-y-2">
            {rows.map((row) => (
              <div
                key={row.labelEn}
                className="flex justify-between gap-4 text-sm border-b border-border/60 pb-2 last:border-0"
              >
                <dt
                  className={`text-text-secondary ${language === "bn" ? "font-bn" : ""}`}
                >
                  {language === "bn" ? row.labelBn : row.labelEn}
                </dt>
                <dd className="font-medium tabular">{row.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className={language === "bn" ? "font-bn" : undefined}>
            {t.assess.compositionDemo}
          </CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                type="number"
                domain={[0, 100]}
                tickFormatter={(v) => pct(Number(v), 0)}
              />
              <YAxis type="category" dataKey="key" width={72} tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [pct(Number(v ?? 0)), ""]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}