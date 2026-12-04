"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Box, Cpu, Layers, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SectionEyebrow,
  SectionLead,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";

export function TechnologySection() {
  const { t, bn } = useI18n();
  const m = t.marketing;

  const stack = [
    { icon: MonitorSmartphone, title: m.techStack1Title, copy: m.techStack1Body },
    { icon: Layers, title: m.techStack2Title, copy: m.techStack2Body },
    { icon: Box, title: m.techStack3Title, copy: m.techStack3Body },
    { icon: Cpu, title: m.techStack4Title, copy: m.techStack4Body },
  ];

  return (
    <SectionShell id="hardware" className={bn ? "font-bn" : undefined}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-2xl">
          <SectionEyebrow>{m.techEyebrow}</SectionEyebrow>
          <SectionTitle className={bn ? undefined : "font-display"}>
            {m.techTitle}
          </SectionTitle>
          <SectionLead>{m.techLead}</SectionLead>
        </div>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {stack.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            className="surface-card rounded-2xl p-6"
          >
            <item.icon className="size-5 text-accent" aria-hidden />
            <h3 className="mt-4 text-base font-semibold text-text">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {item.copy}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <Button variant="outline" asChild>
          <Link href="/hardware">{m.techCta}</Link>
        </Button>
        <p className="text-sm text-text-secondary">{m.techCtaNote}</p>
      </motion.div>
    </SectionShell>
  );
}