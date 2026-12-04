"use client";

import { motion } from "motion/react";
import { AlertTriangle, Cpu, Gauge, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { MetricCard } from "@/components/shared/metric-card";
import { StationDiagram } from "@/components/hardware/station-diagram";
import { HardwareComparisonTable } from "@/components/hardware/comparison-table";
import { RoadmapTimeline } from "@/components/hardware/roadmap-timeline";
import { hardwareConcept, simulatedDeviceStats } from "@/data/mock-hardware";
import { useI18n } from "@/hooks/use-i18n";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HardwarePage() {
  const { language, t, bn, digits, tr } = useI18n();
  const h = t.hardware;

  const statValue = (raw: string) => {
    if (!bn) return raw;
    if (raw === "Connected*") return tr("Connected*", "সংযুক্ত*");
    return digits(raw);
  };

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.hardware}
        description={bn ? hardwareConcept.descriptionBn : hardwareConcept.descriptionEn}
        actions={
          <Badge variant="outline" className="gap-1">
            <Sparkles className="size-3" />
            {h.futureConcept}
          </Badge>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-text"
      >
        <AlertTriangle className="size-5 shrink-0 text-warning" />
        <p>{h.disclaimer}</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {simulatedDeviceStats.map((stat, i) => (
          <MetricCard
            key={stat.labelEn}
            label={bn ? stat.labelBn : stat.labelEn}
            value={statValue(stat.value)}
            icon={i === 0 ? Gauge : Cpu}
            delay={i * 0.05}
          />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {bn ? hardwareConcept.nameBn : hardwareConcept.nameEn}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <StationDiagram locale={language} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{h.components}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {hardwareConcept.components.map((c, i) => (
              <motion.div
                key={c.nameEn}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-lg border border-border p-4 bg-bg/40"
              >
                <p className="font-semibold text-sm text-text">
                  {bn ? c.nameBn : c.nameEn}
                </p>
                <p className="text-sm text-text-secondary mt-1">
                  {bn ? c.detailBn : c.detailEn}
                </p>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4">{h.mobileVsStation}</h2>
        <HardwareComparisonTable bn={bn} />
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">{h.roadmap}</h2>
        <Card>
          <CardContent className="pt-6">
            <RoadmapTimeline bn={bn} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}