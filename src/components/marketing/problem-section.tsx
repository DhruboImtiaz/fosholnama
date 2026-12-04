"use client";

import { motion } from "motion/react";
import {
  SectionEyebrow,
  SectionLead,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

const conventionalEn = [
  "Hand sorting varies by inspector fatigue and lighting",
  "Verbal grades rarely travel with the shipment",
  "Disputes delay payment and erode trust at the yard",
];
const conventionalBn = [
  "হাতে বাছাই পরিদর্শকের ক্লান্তি ও আলোর ওপর নির্ভর করে",
  "মৌখিক গ্রেড খুব কমই চালানের সঙ্গে যায়",
  "বিতর্ক পেমেন্ট দেরি করে ও ইয়ার্ডে বিশ্বাস কমায়",
];
const digitalEn = [
  "Captured samples with repeatable visual breakdowns",
  "Shareable assessment summaries for both parties",
  "Indicative price bands tied to measured attributes",
];
const digitalBn = [
  "পুনরাবৃত্তিযোগ্য ভিজ্যুয়াল বিভাজনসহ ক্যাপচার নমুনা",
  "উভয় পক্ষের জন্য শেয়ারযোগ্য মূল্যায়ন সারাংশ",
  "মাপা বৈশিষ্ট্যের সঙ্গে যুক্ত নির্দেশক মূল্য ব্যান্ড",
];

export function ProblemSection() {
  const { t, bn } = useI18n();
  const m = t.marketing;
  const conventional = bn ? conventionalBn : conventionalEn;
  const digital = bn ? digitalBn : digitalEn;

  return (
    <SectionShell id="about" className={bn ? "font-bn" : undefined}>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow>{m.problemEyebrow}</SectionEyebrow>
          <SectionTitle className={bn ? undefined : "font-display"}>
            {m.problemTitle}
          </SectionTitle>
          <SectionLead>{m.problemLead}</SectionLead>
          <ul className="mt-10 space-y-4 border-t border-border pt-8">
            {[m.problemCard1, m.problemCard2, m.problemCard3].map((label) => (
              <li
                key={label}
                className="flex items-start gap-3 text-sm font-medium text-text sm:text-base"
              >
                <span
                  className="mt-2 h-px w-6 shrink-0 bg-accent"
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="grid gap-0 overflow-hidden rounded-2xl border border-border sm:grid-cols-2"
        >
          <ComparePanel
            title={m.problemConventionalTitle}
            tone="muted"
            items={conventional}
          />
          <ComparePanel
            title={m.problemDigitalTitle}
            tone="accent"
            items={digital}
          />
        </motion.div>
      </div>
    </SectionShell>
  );
}

function ComparePanel({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "muted" | "accent";
}) {
  return (
    <div
      className={cn(
        "p-6 sm:p-7",
        tone === "accent"
          ? "bg-accent-light/70"
          : "bg-surface border-b border-border sm:border-b-0 sm:border-r",
      )}
    >
      <h3 className="text-sm font-semibold tracking-tight text-text">{title}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((line) => (
          <li
            key={line}
            className="text-sm leading-relaxed text-text-secondary"
          >
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
