"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ClipboardCheck, Coins, Package, Scale } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { MetricCard } from "@/components/shared/metric-card";
import { BatchDrawer, PoStatusBadge } from "@/components/procurement/batch-drawer";
import { SupplierGrid } from "@/components/procurement/supplier-grid";
import { mockProcurement } from "@/data/mock-procurement";
import { mockSuppliers } from "@/data/mock-suppliers";
import { chartColors, tooltipStyle } from "@/components/charts/chart-theme";
import { useI18n } from "@/hooks/use-i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProcurementRecord, ProcurementStatus } from "@/types";

const trendData = [
  { week: "W1", value: 12 },
  { week: "W2", value: 15 },
  { week: "W3", value: 11 },
  { week: "W4", value: 18 },
  { week: "W5", value: 14 },
  { week: "W6", value: 16 },
];

export default function ProcurementPage() {
  const { bn, t, bdt, n, kg, digits } = useI18n();
  const perKg = t.common.perKg;
  const [orders, setOrders] = useState(mockProcurement);
  const [selected, setSelected] = useState<ProcurementRecord | null>(null);

  const kpis = useMemo(() => {
    const pending = orders.filter((o) => o.status === "pending" || o.status === "in-review").length;
    const approvedVol = orders
      .filter((o) => o.status === "approved" || o.status === "received")
      .reduce((s, o) => s + o.quantityKg, 0);
    const avgDelta =
      orders.reduce((s, o) => s + (o.assessedPricePerKg - o.offeredPricePerKg), 0) / orders.length;
    return { pending, approvedVol, avgDelta };
  }, [orders]);

  const updateStatus = (id: string, status: ProcurementStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    setSelected((s) => (s?.id === id ? { ...s, status } : s));
  };

  const chartData = trendData.map((d) => ({
    week: digits(d.week),
    value: d.value,
  }));

  const volumeTons = n(kpis.approvedVol / 1000, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const avgDeltaLabel = `${kpis.avgDelta >= 0 ? "+" : ""}${bdt(Math.round(kpis.avgDelta))}${perKg}`;

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.procurement}
        description={t.procurement.description}
        actions={<Badge variant="demo">{t.common.simulated}</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-8">
        <MetricCard
          label={t.procurement.openPOs}
          value={n(kpis.pending, { maximumFractionDigits: 0 })}
          icon={ClipboardCheck}
          delay={0}
        />
        <MetricCard
          label={t.procurement.approvedVolume}
          value={`${volumeTons}${t.procurement.tons}`}
          icon={Package}
          delay={0.05}
        />
        <MetricCard
          label={t.procurement.avgPriceDelta}
          value={avgDeltaLabel}
          deltaPositive={kpis.avgDelta >= 0}
          icon={Scale}
          delay={0.1}
        />
        <MetricCard
          label={t.procurement.suppliers}
          value={n(mockSuppliers.length, { maximumFractionDigits: 0 })}
          icon={Coins}
          delay={0.15}
        />
      </div>

      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4">{t.procurement.suppliers}</h2>
        <SupplierGrid />
      </section>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">{t.procurement.purchaseOrders}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto -mx-1">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-text-secondary border-b border-border">
                  <th className="pb-3 font-medium">{t.common.po}</th>
                  <th className="pb-3 font-medium">{t.common.batch}</th>
                  <th className="pb-3 font-medium">{t.common.qty}</th>
                  <th className="pb-3 font-medium">{t.common.price}</th>
                  <th className="pb-3 font-medium">{t.common.status}</th>
                  <th className="pb-3" />
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-border last:border-0">
                    <td className="py-3 font-medium tabular">{digits(o.id)}</td>
                    <td className="py-3 text-text-secondary">{o.batchLabel}</td>
                    <td className="py-3 tabular">{kg(o.quantityKg)}</td>
                    <td className="py-3 tabular">
                      {bdt(o.offeredPricePerKg)} → {bdt(o.assessedPricePerKg)}
                    </td>
                    <td className="py-3">
                      <PoStatusBadge status={o.status} />
                    </td>
                    <td className="py-3 text-right">
                      <Button variant="ghost" size="sm" onClick={() => setSelected(o)}>
                        {t.common.view}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {t.procurement.poTrend}
              <Badge variant="demo" className="ml-2 align-middle text-[10px]">
                {t.common.simulated}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid stroke={chartColors.grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: chartColors.muted }} />
                <YAxis
                  tick={{ fontSize: 10, fill: chartColors.muted }}
                  width={28}
                  tickFormatter={(v) => n(Number(v), { maximumFractionDigits: 0 })}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v) => [n(Number(v), { maximumFractionDigits: 0 }), t.procurement.openPOs]}
                  labelFormatter={(label) => digits(String(label))}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={chartColors.forest}
                  fill={chartColors.forest}
                  fillOpacity={0.12}
                  strokeWidth={2}
                  name={t.procurement.openPOs}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <BatchDrawer
        record={selected}
        onClose={() => setSelected(null)}
        onStatus={updateStatus}
      />
    </div>
  );
}