"use client";

import {
  Area,
  AreaChart,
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import {
  brokenGrainTrend,
  qualityDistribution,
  ricePriceTrend,
} from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { chartRegionLabel } from "@/lib/region-labels";
import { Badge } from "@/components/ui/badge";

const lineKeys = ["naogaon", "dhaka", "dinajpur", "bogura"] as const;

function SimLabel() {
  const { t } = useI18n();
  return (
    <Badge variant="demo" className="ml-2 align-middle">
      {t.common.simulated}
    </Badge>
  );
}

export function MarketPriceCharts() {
  const { bn, t, bdt, pct, n, digits } = useI18n();
  const qData = qualityDistribution.map((q) => ({
    name: bn ? q.labelBn : q.labelEn,
    count: q.count,
  }));

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {t.market.riceWholesaleTrend}
            <SimLabel />
          </CardTitle>
          <CardDescription>{t.market.riceWholesaleTrendDesc}</CardDescription>
        </CardHeader>
        <CardContent className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ricePriceTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: chartColors.muted }}
                tickFormatter={(v) => digits(String(v).slice(5))}
              />
              <YAxis
                tick={{ fontSize: 10, fill: chartColors.muted }}
                width={36}
                tickFormatter={(v) => n(Number(v), { maximumFractionDigits: 0 })}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [bdt(Number(v)), ""]}
                labelFormatter={(label) => digits(String(label))}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {lineKeys.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={chartRegionLabel(key, bn ? "bn" : "en")}
                  stroke={
                    key === "naogaon"
                      ? chartColors.forest
                      : key === "dhaka"
                        ? chartColors.accent
                        : key === "dinajpur"
                          ? chartColors.gold
                          : chartColors.warning
                  }
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {t.market.brokenGrainTrend}
            <SimLabel />
          </CardTitle>
          <CardDescription>{t.market.brokenGrainTrendDesc}</CardDescription>
        </CardHeader>
        <CardContent className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={brokenGrainTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: chartColors.muted }}
                tickFormatter={(v) => digits(String(v))}
              />
              <YAxis
                tick={{ fontSize: 10, fill: chartColors.muted }}
                width={32}
                tickFormatter={(v) => pct(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [pct(Number(v)), t.common.broken]}
                labelFormatter={(label) => digits(String(label))}
              />
              <Area
                type="monotone"
                dataKey="pct"
                stroke={chartColors.broken}
                fill={chartColors.broken}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-base">
            {t.market.gradeDistribution}
            <SimLabel />
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={qData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: chartColors.muted }} />
              <YAxis
                tick={{ fontSize: 10, fill: chartColors.muted }}
                allowDecimals={false}
                tickFormatter={(v) => n(Number(v), { maximumFractionDigits: 0 })}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [n(Number(v), { maximumFractionDigits: 0 }), t.market.lots]}
              />
              <Bar dataKey="count" fill={chartColors.forest} radius={[6, 6, 0, 0]} name={t.market.lots} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}