"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { subscriptionPlans } from "@/data/mock-pricing";
import {
  SectionEyebrow,
  SectionLead,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

export function BusinessModelSection() {
  const { bn, t, bdt } = useI18n();
  const m = t.marketing;
  const p = t.pricing;

  const featured = subscriptionPlans.filter((plan) =>
    ["farmer", "professional", "business"].includes(plan.id),
  );

  return (
    <SectionShell id="pricing" className={`bg-surface/40 ${bn ? "font-bn" : ""}`}>
      <div className="max-w-2xl">
        <SectionEyebrow>{m.businessEyebrow}</SectionEyebrow>
        <SectionTitle>{m.businessTitle}</SectionTitle>
        <SectionLead>{m.businessLead}</SectionLead>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {featured.map((plan, i) => (
          <motion.article
            key={plan.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-2xl border p-6 shadow-soft",
              plan.highlighted
                ? "border-forest/30 bg-surface ring-1 ring-forest/10"
                : "border-border bg-surface",
            )}
          >
            {plan.highlighted ? (
              <Badge className="absolute -top-2.5 right-4" variant="gold">
                {m.businessPopularBadge}
              </Badge>
            ) : null}
            <h3 className="text-lg font-semibold text-text">
              {bn ? plan.nameBn : plan.nameEn}
            </h3>
            <p className="mt-2 text-sm text-text-secondary">
              {bn ? plan.descriptionBn : plan.descriptionEn}
            </p>
            <p className="mt-6 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tabular tracking-tight text-text">
                {plan.monthlyPrice === 0
                  ? p.free
                  : plan.monthlyPrice === null
                    ? p.custom
                    : bdt(plan.monthlyPrice)}
              </span>
              {plan.monthlyPrice && plan.monthlyPrice > 0 ? (
                <span className="text-sm text-text-secondary">{m.businessPerMoDemo}</span>
              ) : null}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {(bn ? plan.featuresBn : plan.featuresEn).slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className="flex gap-2 text-sm text-text-secondary"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-success"
                    aria-hidden
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button asChild>
          <Link href="/pricing">{m.businessCta}</Link>
        </Button>
        <p className="text-sm text-text-secondary">{m.businessNote}</p>
      </div>
    </SectionShell>
  );
}