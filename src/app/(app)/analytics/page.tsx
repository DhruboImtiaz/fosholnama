"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import {
  expenditureByMonth,
  grainDimensions,
  qualityOverTime,
  qualityPriceScatter,
  rejectionTrends,
  supplierConsistency,
  volumeByRegion,
} from "@/data/mock-analytics";
import { useI18n } from "@/hooks/use-i18n";
import { regionLabel, supplierChartLabel } from "@/lib/region-labels";

export default function AnalyticsPage() {
  const { bn, t, bdt, pct, n, mm, digits } = useI18n();

  const volumeData = volumeByRegion.map((row) => ({
    ...row,
    regionLabel: regionLabel(row.region, bn ? "bn" : "en"),
  }));

  const supplierData = supplierConsistency.map((row) => ({
    ...row,
    supplierLabel: supplierChartLabel(row.supplier, bn ? "bn" : "en"),
  }));

  const grainData = grainDimensions.map((row) => ({
    ...row,
    week: digits(row.week),
  }));

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.analytics}
        description={t.analytics.description}
        actions={<Badge variant="demo">{t.common.demoData}</Badge>}
      />

      <div className="grid gap-5">
        <ChartCard title={t.analytics.qualityOverTime} description={t.analytics.qualityOverTimeDesc} height={300}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={qualityOverTime}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: chartColors.muted }}
                tickFormatter={(v) => digits(String(v))}
              />
              <YAxis
                tick={{ fontSize: 10, fill: chartColors.muted }}
                tickFormatter={(v) => pct(Number(v))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v, name) => [pct(Number(v)), String(name)]}
                labelFormatter={(label) => digits(String(label))}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="whole" name={t.common.whole} stroke={chartColors.whole} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="broken" name={t.common.broken} stroke={chartColors.broken} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="impurity" name={t.analytics.impurity} stroke={chartColors.impurity} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard title={t.analytics.supplierConsistency} description={t.analytics.supplierConsistencyDesc} height={280}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={supplierData} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[70, 100]}
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                  tickFormatter={(v) => n(Number(v), { maximumFractionDigits: 0 })}
                />
                <YAxis
                  type="category"
                  dataKey="supplierLabel"
                  width={72}
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v, name) => [
                    name === t.analytics.wholePct || name === "whole"
                      ? pct(Number(v))
                      : n(Number(v), { maximumFractionDigits: 0 }),
                    name === "whole"
                      ? t.analytics.wholePct
                      : name === "score"
                        ? t.analytics.score
                        : String(name),
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="score" name={t.analytics.score} fill={chartColors.forest} radius={[0, 4, 4, 0]} />
                <Bar dataKey="whole" name={t.analytics.wholePct} fill={chartColors.accent} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title={t.analytics.grainDimensions} description={t.analytics.grainDimensionsDesc} height={280}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={grainData}>
                <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: chartColors.muted }} />
                <YAxis
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                  domain={[1.9, 6.5]}
                  tickFormatter={(v) => mm(Number(v))}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v, name) => [mm(Number(v)), String(name)]}
                  labelFormatter={(label) => digits(String(label))}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="length" name={t.analytics.length} stroke={chartColors.forest} strokeWidth={2} />
                <Line type="monotone" dataKey="width" name={t.analytics.width} stroke={chartColors.gold} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title={t.analytics.qualityVsPrice} description={t.analytics.qualityVsPriceDesc} height={300}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="whole"
                name={t.common.whole}
                tick={{ fontSize: 10, fill: chartColors.muted }}
                tickFormatter={(v) => pct(Number(v))}
              />
              <YAxis
                type="number"
                dataKey="price"
                name={t.common.price}
                tick={{ fontSize: 10, fill: chartColors.muted }}
                tickFormatter={(v) => bdt(Number(v))}
              />
              <ZAxis range={[60, 60]} />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(v, name) => [
                  name === "price" || name === t.common.price
                    ? bdt(Number(v))
                    : pct(Number(v)),
                  String(name),
                ]}
                labelFormatter={(_, payload) => {
                  const p = payload?.[0]?.payload as { id?: string };
                  return p?.id ? digits(p.id) : "";
                }}
              />
              <Scatter data={qualityPriceScatter} fill={chartColors.accent} />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard title={t.analytics.expenditureByMonth} description={t.analytics.expenditureByMonthDesc} height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenditureByMonth}>
                <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: chartColors.muted }}
                  tickFormatter={(v) => digits(String(v))}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                  tickFormatter={(v) =>
                    `${n(Number(v) / 1000, { maximumFractionDigits: 0 })}${t.analytics.thousand}`
                  }
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v) => [bdt(Number(v)), t.analytics.spend]}
                  labelFormatter={(label) => digits(String(label))}
                />
                <Bar dataKey="amount" fill={chartColors.forest} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title={t.analytics.rejectionRate} description={t.analytics.rejectionRateDesc} height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rejectionTrends}>
                <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: chartColors.muted }}
                  tickFormatter={(v) => digits(String(v))}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                  tickFormatter={(v) => pct(Number(v))}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v) => [pct(Number(v)), t.analytics.rate]}
                  labelFormatter={(label) => digits(String(label))}
                />
                <Line type="monotone" dataKey="rate" stroke={chartColors.error} strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title={t.analytics.volumeByRegion} description={t.analytics.volumeByRegionDesc} height={280}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volumeData}>
              <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="regionLabel" tick={{ fontSize: 10, fill: chartColors.muted }} />
              <YAxis
                tick={{ fontSize: 10, fill: chartColors.muted }}
                allowDecimals={false}
                tickFormatter={(v) => n(Number(v), { maximumFractionDigits: 0 })}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [n(Number(v), { maximumFractionDigits: 0 }), t.analytics.assessments]}
              />
              <Bar dataKey="assessments" name={t.analytics.assessments} fill={chartColors.accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  description,
  height,
  children,
}: {
  title: string;
  description: string;
  height: number;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base flex flex-wrap items-center gap-2">
              {title}
              <Badge variant="demo" className="text-[10px]">
                {t.common.simulated}
              </Badge>
            </CardTitle>
            <CardDescription className="mt-2 flex gap-2">
              <Info className="size-4 shrink-0 text-text-secondary mt-0.5" />
              <span>{description}</span>
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent style={{ height }}>{children}</CardContent>
    </Card>
  );
}