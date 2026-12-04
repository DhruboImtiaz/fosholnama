"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { featureComparison, subscriptionPlans } from "@/data/mock-pricing";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

function localizeComparisonCell(value: string, bn: boolean, digits: (v: string | number) => string) {
  if (!bn) return value;
  const map: Record<string, string> = {
    Yes: "হ্যাঁ",
    Custom: "কাস্টম",
    Basic: "মৌলিক",
    Full: "সম্পূর্ণ",
    Preview: "প্রিভিউ",
    Priority: "অগ্রাধিকার",
    "Unlimited*": "সীমাহীন*",
    "—": "—",
  };
  if (map[value]) return map[value];
  if (/^\d+$/.test(value)) return digits(value);
  return digits(value);
}

export default function PricingPage() {
  const { bn, t, bdt, digits } = useI18n();
  const p = t.pricing;
  const [yearly, setYearly] = useState(false);

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader title={p.title} description={p.pageDescription} />

      <div className="mb-6 flex items-center justify-center gap-3">
        <span className={cn("text-sm", !yearly && "font-semibold text-text")}>{p.monthly}</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          onClick={() => setYearly((y) => !y)}
          className={cn(
            "relative h-7 w-12 rounded-full border border-border transition-colors",
            yearly ? "bg-forest" : "bg-accent-light",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 size-6 rounded-full bg-white shadow transition-transform",
              yearly ? "translate-x-5" : "translate-x-0.5",
            )}
          />
        </button>
        <span className={cn("text-sm", yearly && "font-semibold text-text")}>
          {p.yearly}
          <Badge variant="success" className="ml-2">
            {p.yearlyOff}
          </Badge>
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-4 mb-10">
        {subscriptionPlans.map((plan, i) => {
          const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card
                className={cn(
                  "h-full flex flex-col",
                  plan.highlighted && "border-forest ring-2 ring-forest/20 shadow-soft",
                )}
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-lg">{bn ? plan.nameBn : plan.nameEn}</CardTitle>
                    {plan.highlighted ? (
                      <Badge variant="gold">{p.popular}</Badge>
                    ) : null}
                  </div>
                  <CardDescription>{bn ? plan.descriptionBn : plan.descriptionEn}</CardDescription>
                  <p className="text-3xl font-semibold tabular text-text pt-2">
                    {price === null ? (
                      p.custom
                    ) : price === 0 ? (
                      p.free
                    ) : (
                      <>
                        {bdt(price)}
                        <span className="text-sm font-normal text-text-secondary">
                          /{yearly ? p.perYear : p.perMonth}
                        </span>
                      </>
                    )}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-2 text-sm flex-1">
                    {(bn ? plan.featuresBn : plan.featuresEn).map((f) => (
                      <li key={f} className="flex gap-2 text-text-secondary">
                        <Check className="size-4 shrink-0 text-success mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" variant={plan.highlighted ? "default" : "secondary"} asChild>
                    <Link href="/onboarding">{p.getStarted}</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">{p.featureComparison}</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border text-text-secondary text-left">
                <th className="py-2 font-medium">{p.feature}</th>
                <th className="py-2 font-medium">{p.planFarmer}</th>
                <th className="py-2 font-medium">{p.planPro}</th>
                <th className="py-2 font-medium">{p.planBusiness}</th>
                <th className="py-2 font-medium">{p.planEnterprise}</th>
              </tr>
            </thead>
            <tbody>
              {featureComparison.map((row) => (
                <tr key={row.featureEn} className="border-b border-border last:border-0">
                  <td className="py-3 pr-4 text-text">{bn ? row.featureBn : row.featureEn}</td>
                  <td className="py-3 tabular">{localizeComparisonCell(row.farmer, bn, digits)}</td>
                  <td className="py-3 tabular">{localizeComparisonCell(row.professional, bn, digits)}</td>
                  <td className="py-3 tabular">{localizeComparisonCell(row.business, bn, digits)}</td>
                  <td className="py-3 tabular">{localizeComparisonCell(row.enterprise, bn, digits)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="flex gap-2 rounded-xl border border-border bg-accent-light/40 px-4 py-3 text-sm text-text-secondary">
        <Info className="size-4 shrink-0 mt-0.5" />
        <p>{p.hypothesis}</p>
      </div>
    </div>
  );
}