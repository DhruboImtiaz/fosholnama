"use client";

import { ChevronDown } from "lucide-react";
import { commodities } from "@/data/commodities";
import { mockMarketPrices } from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";
import type { CommodityId } from "@/types";

const regions = [...new Set(mockMarketPrices.map((m) => m.region))];

export function MarketSelectors({
  commodityId,
  region,
  onCommodity,
  onRegion,
}: {
  commodityId: CommodityId;
  region: string;
  onCommodity: (id: CommodityId) => void;
  onRegion: (r: string) => void;
}) {
  const { bn, t, language } = useI18n();

  return (
    <div className="flex flex-wrap gap-3">
      <label className="relative min-w-[160px]">
        <span className="sr-only">{t.market.commodity}</span>
        <select
          value={commodityId}
          onChange={(e) => onCommodity(e.target.value as CommodityId)}
          className={cn(
            "h-10 w-full appearance-none rounded-lg border border-border bg-surface pl-3 pr-9 text-sm text-text",
            bn && "font-bn",
          )}
        >
          {commodities.map((c) => (
            <option key={c.id} value={c.id} disabled={!c.demoReady}>
              {bn ? c.nameBn : c.nameEn}
              {!c.demoReady ? " ·" : ""}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
      </label>
      <label className="relative min-w-[140px]">
        <span className="sr-only">{t.market.region}</span>
        <select
          value={region}
          onChange={(e) => onRegion(e.target.value)}
          className={cn(
            "h-10 w-full appearance-none rounded-lg border border-border bg-surface pl-3 pr-9 text-sm text-text",
            bn && "font-bn",
          )}
        >
          {regions.map((r) => {
            const m = mockMarketPrices.find((p) => p.region === r);
            return (
              <option key={r} value={r}>
                {language === "bn" ? m?.regionBn ?? r : r}
              </option>
            );
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
      </label>
    </div>
  );
}