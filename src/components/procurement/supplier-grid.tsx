"use client";

import { motion } from "motion/react";
import { Building2, MapPin, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockSuppliers } from "@/data/mock-suppliers";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";
import type { Supplier } from "@/types";

export function SupplierGrid({ onSelect }: { onSelect?: (s: Supplier) => void }) {
  const { bn, t, pct, n } = useI18n();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {mockSuppliers.map((s, i) => (
        <motion.button
          key={s.id}
          type="button"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          onClick={() => onSelect?.(s)}
          className="text-left"
        >
          <Card className={cn("h-full hover:border-accent/50 transition-colors", bn && "font-bn")}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base leading-snug">
                  {bn ? s.nameBn : s.name}
                </CardTitle>
                <Badge variant={s.reliabilityScore >= 85 ? "success" : "warning"}>
                  {n(s.reliabilityScore, { maximumFractionDigits: 0 })}
                </Badge>
              </div>
              <p className="text-xs text-text-secondary flex items-center gap-1">
                <MapPin className="size-3" />
                {bn ? s.regionBn : s.region}
              </p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-text-secondary">{t.roles[s.role]}</p>
              <motion.div className="grid grid-cols-2 gap-2 tabular text-xs">
                <div className="rounded-lg bg-bg px-2 py-2">
                  <p className="text-text-secondary">{t.common.whole}</p>
                  <p className="font-semibold text-text">{pct(s.avgWholeGrainPct)}</p>
                </div>
                <motion.div className="rounded-lg bg-bg px-2 py-2">
                  <p className="text-text-secondary">{t.common.broken}</p>
                  <p className="font-semibold text-text">{pct(s.avgBrokenPct)}</p>
                </motion.div>
              </motion.div>
              <p className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Truck className="size-3.5" />
                {n(s.batchesDelivered, { maximumFractionDigits: 0 })}{" "}
                {t.common.batches}
                <Building2 className="size-3.5 ml-auto" />
              </p>
            </CardContent>
          </Card>
        </motion.button>
      ))}
    </div>
  );
}