"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  brokenGrainTrend,
  mockMarketPrices,
  qualityDistribution,
  ricePriceTrend,
} from "@/data/mock-market";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import { useI18n } from "@/hooks/use-i18n";

export function DashboardCharts() {
  const { language, t, n, tr, digits, bdt, pct } = useI18n();
  const ct = t.dashboardCharts;

  const regional = mockMarketPrices.map((m) => ({
    region: language === "bn" ? m.regionBn : m.region,
    wholesale: m.wholesale,
    retail: m.retail,
  }));

  const qualityData = qualityDistribution.map((q) => ({
    grade: language === "bn" ? q.labelBn : q.labelEn,
    count: q.count,
  }));

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{ct.ricePriceTitle}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{ct.ricePriceSub}</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ricePriceTrend}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: chartColors.muted }}
                tickFormatter={(v: string) => digits(v.slice(5))}
              />
              <YAxis
                tick={{ fontSize: 11, fill: chartColors.muted }}
                domain={[55, 80]}
                width={40}
                tickFormatter={(v) => n(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [bdt(Number(v)), ""]}
                labelFormatter={(label) => digits(String(label).slice(5))}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="naogaon"
                name={tr("Naogaon", "নওগাঁ")}
                stroke={chartColors.forest}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="dhaka"
                name={tr("Dhaka", "ঢাকা")}
                stroke={chartColors.accent}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="dinajpur"
                name={tr("Dinajpur", "দিনাজপুর")}
                stroke={chartColors.gold}
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="bogura"
                name={tr("Bogura", "বগুড়া")}
                stroke={chartColors.warning}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{ct.qualityTitle}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{ct.qualitySub}</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={qualityData}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="grade"
                tick={{ fontSize: 11, fill: chartColors.muted }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: chartColors.muted }}
                width={28}
                tickFormatter={(v) => n(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [n(Number(v)), ct.assessments]}
              />
              <Bar
                dataKey="count"
                name={ct.assessments}
                fill={chartColors.accent}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{ct.brokenTitle}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{ct.brokenSub}</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={brokenGrainTrend}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: chartColors.muted }}
                tickFormatter={(v: string) => digits(v)}
              />
              <YAxis
                tick={{ fontSize: 11, fill: chartColors.muted }}
                domain={[10, 22]}
                width={36}
                tickFormatter={(v) => pct(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [pct(Number(v)), ct.brokenPct]}
                labelFormatter={(label) => digits(String(label))}
              />
              <Line
                type="monotone"
                dataKey="pct"
                name={ct.brokenPct}
                stroke={chartColors.warning}
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{ct.regionalTitle}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{ct.regionalSub}</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regional} margin={{ bottom: 8 }}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" />
              <XAxis
                dataKey="region"
                tick={{ fontSize: 10, fill: chartColors.muted }}
                interval={0}
                angle={-25}
                textAnchor="end"
                height={48}
              />
              <YAxis
                tick={{ fontSize: 11, fill: chartColors.muted }}
                width={28}
                tickFormatter={(v) => n(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [bdt(Number(v)), ""]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar
                dataKey="wholesale"
                name={ct.wholesale}
                fill={chartColors.forest}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="retail"
                name={ct.retail}
                fill={chartColors.gold}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}