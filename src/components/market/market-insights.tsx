"use client";

import { motion } from "motion/react";
import { Lightbulb, MapPin, TrendingUp } from "lucide-react";
import { marketInsights } from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tagIcon = {
  trend: TrendingUp,
  quality: Lightbulb,
  region: MapPin,
} as const;

export function MarketInsights() {
  const { bn, t } = useI18n();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t.dashboard.marketInsights}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {marketInsights.map((item, i) => {
          const Icon = tagIcon[item.tag as keyof typeof tagIcon] ?? Lightbulb;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-lg border border-border bg-bg/50 p-4"
            >
              <div className="flex items-start gap-3">
                <div className="size-8 shrink-0 rounded-lg bg-accent-light text-forest flex items-center justify-center">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className={cn("text-sm font-semibold text-text", bn && "font-bn")}>
                      {bn ? item.titleBn : item.titleEn}
                    </h4>
                    <Badge variant="outline">{t.common.demo}</Badge>
                  </div>
                  <p className={cn("text-sm text-text-secondary", bn && "font-bn")}>
                    {bn ? item.bodyBn : item.bodyEn}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}