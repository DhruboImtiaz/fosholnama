"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CircleDollarSign,
  Cpu,
  Layers,
  Percent,
  ScanLine,
  Sparkles,
  Wheat,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { MetricCard } from "@/components/shared/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { RecentAssessmentsTable } from "@/components/dashboard/recent-assessments-table";
import { procurementStatusLabel } from "@/lib/procurement-status";
import { useI18n } from "@/hooks/use-i18n";
import { mockAssessments } from "@/data/mock-assessments";
import { marketInsights } from "@/data/mock-market";
import { mockProcurement } from "@/data/mock-procurement";
import { mockSuppliers } from "@/data/mock-suppliers";
import { commodities } from "@/data/commodities";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { t, language, prefs, n, pct, bdt, kg, digits, tr } = useI18n();
  const commodity = commodities.find((c) => c.id === prefs.commodity);

  const total = mockAssessments.length;
  const avgWhole =
    mockAssessments.reduce((s, a) => s + a.metrics.wholeGrainPct, 0) / total;
  const avgBroken =
    mockAssessments.reduce((s, a) => s + a.metrics.brokenGrainPct, 0) / total;
  const avgPrice =
    mockAssessments.reduce(
      (s, a) => s + (a.price.indicativeMin + a.price.indicativeMax) / 2,
      0,
    ) / total;

  const recommendations = [
    {
      en: "Prefer lots above 80% whole grain for premium wholesale channels.",
      bn: "প্রিমিয়াম পাইকারি চ্যানেলের জন্য ৮০%+ অখণ্ড দানা লট পছন্দ করুন।",
    },
    {
      en: "Re-sample when visible impurities exceed 5% in demonstration checks.",
      bn: "ডেমো যাচাইয়ে দৃশ্যমান অপদ্রব্য ৫% ছাড়ালে পুনরায় নমুনা নিন।",
    },
    {
      en: "Pair visual grades with manual moisture readings before mill intake.",
      bn: "মিল ইনটেকের আগে দৃশ্যমান গ্রেডের সাথে ম্যানুয়াল আর্দ্রতা পাঠ যোগ করুন।",
    },
  ];

  const deltaThisWeek = tr(
    `+${n(3)} this week`,
    `+${n(3)} এই সপ্তাহে`,
  );
  const deltaWhole = tr(
    `+${n(1.4)} pts`,
    `+${n(1.4)} পয়েন্ট`,
  );
  const deltaBroken = tr(
    `-${n(0.8)} pts`,
    `-${n(0.8)} পয়েন্ট`,
  );
  const deltaPrice = tr(
    `+৳${n(2)}${t.common.perKg}`,
    `+৳${n(2)}${t.common.perKg}`,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t.dashboard.greeting}
        description={`${language === "bn" ? prefs.locationBn : prefs.location} · ${language === "bn" ? (commodity?.nameBn ?? "") : (commodity?.nameEn ?? "Milled rice")} · ${t.dashboard.simulatedDashboard}`}
        actions={
          <>
            <Badge variant="demo">{t.common.demoData}</Badge>
            <Button asChild>
              <Link href="/assess">
                <ScanLine className="size-4" />
                {t.common.newAssessment}
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={t.dashboard.totalAssessments}
          value={n(total)}
          delta={deltaThisWeek}
          deltaPositive
          icon={Layers}
          spark={[8, 9, 10, 11, 12, 13, 14, 15]}
          delay={0.05}
        />
        <MetricCard
          label={t.dashboard.avgWhole}
          value={pct(avgWhole, 1)}
          delta={deltaWhole}
          deltaPositive
          icon={Wheat}
          spark={[78, 79, 80, 81, 82, 82.5, 83, avgWhole]}
          delay={0.1}
        />
        <MetricCard
          label={t.dashboard.avgBroken}
          value={pct(avgBroken, 1)}
          delta={deltaBroken}
          deltaPositive
          icon={Percent}
          spark={[18, 17.5, 17, 16.5, 16, 15.5, 15.2, avgBroken]}
          delay={0.15}
        />
        <MetricCard
          label={t.dashboard.avgPrice}
          value={bdt(Math.round(avgPrice))}
          delta={deltaPrice}
          deltaPositive
          icon={CircleDollarSign}
          spark={[62, 63, 64, 65, 66, 66.5, 67, avgPrice]}
          delay={0.2}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
      >
        <DashboardCharts />
      </motion.div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <RecentAssessmentsTable />

        <div className="space-y-4">
          <section className="bg-surface border border-border rounded-xl p-5 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold">
                {t.dashboard.marketInsights}
              </h2>
              <Badge variant="outline">{t.common.simulated}</Badge>
            </div>
            <ul className="space-y-3">
              {marketInsights.map((insight) => (
                <li
                  key={insight.id}
                  className="rounded-lg border border-border bg-bg px-3.5 py-3"
                >
                  <p
                    className={cn(
                      "text-sm font-medium mb-1",
                      language === "bn" && "font-bn",
                    )}
                  >
                    {language === "bn" ? insight.titleBn : insight.titleEn}
                  </p>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {language === "bn" ? insight.bodyBn : insight.bodyEn}
                  </p>
                </li>
              ))}
            </ul>
            <Button asChild variant="ghost" size="sm" className="mt-3 px-0">
              <Link href="/market">
                {t.dashboard.openMarketIntel}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </section>

          <section className="bg-forest text-white rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="size-4 text-gold" />
              <h2 className="text-base font-semibold">
                {t.dashboard.recommendations}
              </h2>
            </div>
            <ul className="space-y-2.5">
              {recommendations.map((r, i) => (
                <li
                  key={i}
                  className="text-sm text-white/85 leading-relaxed pl-3 border-l border-white/20"
                >
                  {language === "bn" ? r.bn : r.en}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="lg:col-span-2 bg-surface border border-border rounded-xl p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">
              {t.dashboard.procurementActivity}
            </h2>
            <Button asChild variant="outline" size="sm">
              <Link href="/procurement">{t.dashboard.viewAll}</Link>
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-text-secondary text-left border-b border-border">
                  <th className="pb-2 font-medium">{t.dashboard.procurementPo}</th>
                  <th className="pb-2 font-medium">{t.dashboard.procurementSupplier}</th>
                  <th className="pb-2 font-medium text-right">{t.dashboard.procurementQty}</th>
                  <th className="pb-2 font-medium">{t.dashboard.procurementStatus}</th>
                </tr>
              </thead>
              <tbody>
                {mockProcurement.slice(0, 5).map((po) => {
                  const supplier = mockSuppliers.find(
                    (s) => s.id === po.supplierId,
                  );
                  return (
                    <tr
                      key={po.id}
                      className="border-b border-border last:border-0"
                    >
                      <td className="py-2.5 tabular font-medium">{digits(po.id)}</td>
                      <td className="py-2.5">
                        {language === "bn"
                          ? supplier?.nameBn
                          : supplier?.name}
                      </td>
                      <td className="py-2.5 text-right tabular">
                        {kg(po.quantityKg)}
                      </td>
                      <td className="py-2.5 text-text-secondary">
                        {procurementStatusLabel(po.status, t)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-surface border border-border rounded-xl p-5 shadow-soft">
          <h2 className="text-base font-semibold mb-4">
            {t.dashboard.quickActions}
          </h2>
          <div className="space-y-2">
            {[
              {
                href: "/assess",
                label: t.common.newAssessment,
                icon: ScanLine,
              },
              { href: "/compare", label: t.nav.compare, icon: Layers },
              { href: "/market", label: t.nav.market, icon: CircleDollarSign },
              { href: "/hardware", label: t.nav.hardware, icon: Cpu },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm hover:bg-accent-light transition-colors"
                >
                  <Icon className="size-4 text-forest" />
                  <span className="flex-1">{action.label}</span>
                  <ArrowRight className="size-3.5 text-text-secondary" />
                </Link>
              );
            })}
          </div>
          <div className="mt-4 rounded-lg bg-accent-light/60 border border-border px-3 py-3">
            <p className="text-xs text-text-secondary leading-relaxed">
              {t.dashboard.exploreDemoJourney}
            </p>
            <Button asChild size="sm" className="mt-3 w-full">
              <Link href="/assess">{t.dashboard.startDemoAssessment}</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}