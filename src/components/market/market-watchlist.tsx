"use client";

import { Star, TrendingDown, TrendingUp } from "lucide-react";
import { mockMarketPrices, watchlist } from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function MarketWatchlist() {
  const { bn, t, bdt, pct } = useI18n();
  const perKg = t.common.perKg;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <Star className="size-4 text-gold" />
          {t.market.watchlist}
        </CardTitle>
        <Badge variant="demo">{t.common.simulated}</Badge>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border">
          {watchlist.map((w) => {
            const up = w.changePct >= 0;
            const m = mockMarketPrices.find((p) => p.region === w.region);
            const regionName = bn ? m?.regionBn ?? w.region : w.region;
            return (
              <li key={w.region} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-text">{regionName}</p>
                  <p className="text-xs text-text-secondary">{t.market.milledRiceWholesale}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular text-text">
                    {bdt(w.price)}
                    <span className="text-xs font-normal text-text-secondary">{perKg}</span>
                  </p>
                  <p
                    className={cn(
                      "text-xs tabular font-medium flex items-center justify-end gap-0.5",
                      up ? "text-success" : "text-error",
                    )}
                  >
                    {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                    {pct(Math.abs(w.changePct))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}