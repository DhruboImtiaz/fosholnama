"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { MetricCard } from "@/components/shared/metric-card";
import { MarketSelectors } from "@/components/market/market-selectors";
import { MarketRegionMap } from "@/components/market/market-region-map";
import { MarketPriceCharts } from "@/components/market/market-price-charts";
import { MarketInsights } from "@/components/market/market-insights";
import { MarketWatchlist } from "@/components/market/market-watchlist";
import { mockMarketPrices } from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { regionLabel } from "@/lib/region-labels";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CommodityId } from "@/types";

export default function MarketPage() {
  const { prefs, bn, t, bdt, pct, language } = useI18n();
  const [commodityId, setCommodityId] = useState<CommodityId>(prefs.commodity);
  const [region, setRegion] = useState(prefs.location);

  const row = useMemo(
    () => mockMarketPrices.find((m) => m.region === region) ?? mockMarketPrices[1],
    [region],
  );

  const spark = riceSpark();
  const perKg = t.common.perKg;
  const trendDelta = `${row.trendPct >= 0 ? "+" : ""}${pct(row.trendPct)}`;

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.market.title}
        description={t.market.description}
        actions={
          <Badge variant="demo" className="h-8 px-3 text-xs">
            <Sparkles className="size-3.5 mr-1" />
            {t.common.simulated}
          </Badge>
        }
      />

      <p className="text-sm text-text-secondary mb-6 max-w-3xl">{t.common.filters}</p>
      <div className="mb-6">
        <MarketSelectors
          commodityId={commodityId}
          region={region}
          onCommodity={setCommodityId}
          onRegion={setRegion}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
        <MetricCard
          label={t.market.wholesale}
          value={`${bdt(row.wholesale)}${perKg}`}
          delta={trendDelta}
          deltaPositive={row.trendPct >= 0}
          icon={row.trendPct >= 0 ? ArrowUpRight : ArrowDownRight}
          spark={spark}
          delay={0}
        />
        <MetricCard
          label={t.market.retail}
          value={`${bdt(row.retail)}${perKg}`}
          delta={regionLabel(row.region, language)}
          deltaPositive
          icon={ArrowUpRight}
          delay={0.05}
        />
        <MetricCard
          label={t.market.qualityAdjLow}
          value={`${bdt(row.qualityAdjustedLow)}${perKg}`}
          icon={ArrowDownRight}
          delay={0.1}
        />
        <MetricCard
          label={t.market.qualityAdjHigh}
          value={`${bdt(row.qualityAdjustedHigh)}${perKg}`}
          icon={ArrowUpRight}
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3 mb-6">
        <div className="lg:col-span-2">
          <div className="h-full space-y-3">
            <h3 className="text-base font-semibold tracking-tight px-0.5">
              {t.market.regionalMap}
            </h3>
            <MarketRegionMap selectedRegion={region} onSelect={setRegion} />
          </div>
        </div>
        <div className="space-y-4">
          <MarketWatchlist />
          <WholesaleRetailCard row={row} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 mb-6">
        <div className="lg:col-span-2">
          <MarketPriceCharts />
        </div>
        <MarketInsights />
      </div>
    </div>
  );
}

function WholesaleRetailCard({ row }: { row: (typeof mockMarketPrices)[0] }) {
  const { t, bdt } = useI18n();
  const perKg = t.common.perKg;
  const spread = row.retail - row.wholesale;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t.market.wholesaleVsRetail}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <BarRow label={t.market.wholesale} value={row.wholesale} max={row.retail} color="bg-forest" />
        <BarRow label={t.market.retail} value={row.retail} max={row.retail} color="bg-gold" />
        <p className="text-xs text-text-secondary pt-2 border-t border-border">
          {t.market.retailPremium}{" "}
          <span className="font-medium text-text tabular">
            {bdt(spread)}
            {perKg}
          </span>
        </p>
      </CardContent>
    </Card>
  );
}

function BarRow({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const { bdt } = useI18n();
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-text-secondary">{label}</span>
        <span className="font-semibold tabular text-text">{bdt(value)}</span>
      </div>
      <div className="h-2 rounded-full bg-accent-light overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}

function riceSpark() {
  return [62, 63, 64, 65, 66, 67, 68];
}