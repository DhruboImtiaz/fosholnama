"use client";

import { motion } from "motion/react";
import { Target } from "lucide-react";
import {
  SectionEyebrow,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";

export function SdgSection() {
  const { t, bn } = useI18n();
  const m = t.marketing;

  return (
    <SectionShell className={bn ? "font-bn" : undefined}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl border border-border bg-forest-deep px-6 py-10 text-sidebar-text sm:px-10 sm:py-12"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/20 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-3xl">
          <SectionEyebrow className="text-gold/90">{m.sdgEyebrow}</SectionEyebrow>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Target className="size-6 text-gold" aria-hidden />
            <SectionTitle className="mt-0 text-sidebar-text">{m.sdgTitle}</SectionTitle>
          </div>
          <p className="mt-5 text-pretty text-base leading-relaxed text-sidebar-muted">
            {m.sdgBody}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-sidebar-muted/90">
            {m.sdgDisclaimer}
          </p>
        </div>
      </motion.div>
    </SectionShell>
  );
}