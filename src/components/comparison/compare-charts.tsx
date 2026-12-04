"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Assessment } from "@/types";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import { useI18n } from "@/hooks/use-i18n";

const SERIES_COLORS = [
  chartColors.forest,
  chartColors.warning,
  chartColors.error,
];

export function CompareCharts({
  assessments,
  language,
}: {
  assessments: Assessment[];
  language: "en" | "bn";
}) {
  const { t, digits, pct, tr } = useI18n();

  const barData = [
    {
      metric: tr("Whole", "অখণ্ড"),
      ...Object.fromEntries(
        assessments.map((a, i) => [`s${i}`, a.metrics.wholeGrainPct]),
      ),
    },
    {
      metric: tr("Broken", "ভাঙা"),
      ...Object.fromEntries(
        assessments.map((a, i) => [`s${i}`, a.metrics.brokenGrainPct]),
      ),
    },
    {
      metric: tr("Impurity", "অপদ্রব্য"),
      ...Object.fromEntries(
        assessments.map((a, i) => [`s${i}`, a.metrics.impurityPct]),
      ),
    },
    {
      metric: tr("Discolour", "বিবর্ণ"),
      ...Object.fromEntries(
        assessments.map((a, i) => [`s${i}`, a.metrics.discolourationPct]),
      ),
    },
  ];

  const radarData = [
    "wholeGrainPct",
    "brokenGrainPct",
    "impurityPct",
    "discolourationPct",
  ].map((key) => {
    const labels: Record<string, { en: string; bn: string }> = {
      wholeGrainPct: { en: "Whole", bn: "অখণ্ড" },
      brokenGrainPct: { en: "Broken", bn: "ভাঙা" },
      impurityPct: { en: "Impurity", bn: "অপদ্রব্য" },
      discolourationPct: { en: "Discolour", bn: "বিবর্ণ" },
    };
    const row: Record<string, string | number> = {
      subject: language === "bn" ? labels[key].bn : labels[key].en,
    };
    assessments.forEach((a, i) => {
      row[`s${i}`] = a.metrics[key as keyof typeof a.metrics] as number;
    });
    return row;
  });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-surface p-4 h-80">
        <p className="text-sm font-medium mb-2">{t.compare.metricComparison}</p>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => pct(Number(v), 0)} />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(v) => [pct(Number(v)), ""]}
            />
            <Legend />
            {assessments.map((a, i) => (
              <Bar
                key={a.id}
                dataKey={`s${i}`}
                name={digits(a.id)}
                fill={SERIES_COLORS[i % SERIES_COLORS.length]}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-xl border border-border bg-surface p-4 h-80">
        <p className="text-sm font-medium mb-2">{t.compare.profileOverlay}</p>
        <ResponsiveContainer width="100%" height="90%">
          <RadarChart data={radarData}>
            <PolarGrid stroke={chartColors.grid} />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 9 }}
              tickFormatter={(v) => pct(Number(v), 0)}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(v) => [pct(Number(v)), ""]}
            />
            <Legend />
            {assessments.map((a, i) => (
              <Radar
                key={a.id}
                name={digits(a.id)}
                dataKey={`s${i}`}
                stroke={SERIES_COLORS[i % SERIES_COLORS.length]}
                fill={SERIES_COLORS[i % SERIES_COLORS.length]}
                fillOpacity={0.15}
              />
            ))}
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}