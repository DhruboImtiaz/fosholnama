"use client";

import { motion } from "motion/react";
import {
  SectionEyebrow,
  SectionLead,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";

export function HowItWorksSection() {
  const { t, bn, digits } = useI18n();
  const m = t.marketing;

  const stages = [
    { step: digits("01"), title: m.howStep1Title, description: m.howStep1Body },
    { step: digits("02"), title: m.howStep2Title, description: m.howStep2Body },
    { step: digits("03"), title: m.howStep3Title, description: m.howStep3Body },
    { step: digits("04"), title: m.howStep4Title, description: m.howStep4Body },
  ];

  return (
    <SectionShell
      className={`relative overflow-hidden bg-forest-deep text-white ${bn ? "font-bn" : ""}`}
      bleed
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 15% 20%, color-mix(in srgb, var(--accent) 45%, transparent), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 80%, color-mix(in srgb, var(--gold) 18%, transparent), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <SectionEyebrow className="text-gold">{m.howEyebrow}</SectionEyebrow>
          <SectionTitle
            className={`text-white ${bn ? "" : "font-display"}`}
          >
            {m.howTitle}
          </SectionTitle>
          <SectionLead>
            <span className="text-white/70">{m.howLead}</span>
          </SectionLead>
        </div>

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {stages.map((stage, index) => (
            <motion.li
              key={stage.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="relative"
            >
              <p className="font-display text-4xl font-semibold tabular tracking-tight text-gold/90">
                {stage.step}
              </p>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {stage.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
