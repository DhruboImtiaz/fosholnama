"use client";

import { motion } from "motion/react";
import {
  Building2,
  Handshake,
  Sprout,
  Store,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  SectionEyebrow,
  SectionLead,
  SectionShell,
  SectionTitle,
} from "@/components/marketing/section-shell";
import { useI18n } from "@/hooks/use-i18n";

const segmentsEn: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Farmers",
    description:
      "Document lot quality before transport and arrive at the yard with a shareable reference.",
    icon: Sprout,
  },
  {
    title: "Traders",
    description:
      "Standardize intake checks across agents and reduce back-and-forth on grade disputes.",
    icon: Store,
  },
  {
    title: "Rice mills",
    description:
      "Align procurement teams on measurable broken-grain thresholds for consistent milling yield.",
    icon: Building2,
  },
  {
    title: "Wholesalers",
    description:
      "Compare inbound lots with historical assessments before allocating to regional buyers.",
    icon: Warehouse,
  },
  {
    title: "Cooperatives",
    description:
      "Give member producers a common template for collective marketing and bulk negotiation.",
    icon: Handshake,
  },
];

const segmentsBn: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "কৃষক",
    description:
      "পরিবহনের আগে লটের মান নথিভুক্ত করুন ও ইয়ার্ডে শেয়ারযোগ্য রেফারেন্স নিয়ে পৌঁছান।",
    icon: Sprout,
  },
  {
    title: "ব্যবসায়ী",
    description:
      "এজেন্ট জুড়ে ইনটেক চেক মানসম্মত করুন ও গ্রেড বিতর্ক কমান।",
    icon: Store,
  },
  {
    title: "রাইস মিল",
    description:
      "স্থিতিশীল মিলিং ইয়িল্ডের জন্য পরিমাপযোগ্য ভাঙা-দানা থ্রেশহোল্ডে ক্রয় দল সারিবদ্ধ করুন।",
    icon: Building2,
  },
  {
    title: "পাইকারি বিক্রেতা",
    description:
      "আঞ্চলিক ক্রেতাদের বরাদ্দের আগে ইনবাউন্ড লট ইতিহাসের মূল্যায়নের সঙ্গে তুলুন।",
    icon: Warehouse,
  },
  {
    title: "কৃষি সমবায়",
    description:
      "সদস্য উৎপাদকদের যৌথ বিপণন ও বাল্ক আলোচনার জন্য সাধারণ টেমপ্লেট দিন।",
    icon: Handshake,
  },
];

export function CustomersSection() {
  const { t, bn } = useI18n();
  const m = t.marketing;
  const segments = bn ? segmentsBn : segmentsEn;

  return (
    <SectionShell className={`bg-gradient-to-b from-transparent to-accent-light/30 ${bn ? "font-bn" : ""}`}>
      <div className="max-w-2xl">
        <SectionEyebrow>{m.customersEyebrow}</SectionEyebrow>
        <SectionTitle>{m.customersTitle}</SectionTitle>
        <SectionLead>{m.customersLead}</SectionLead>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {segments.map((seg, i) => (
          <motion.li
            key={seg.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="surface-card list-none rounded-2xl p-6"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-accent-light text-forest">
              <seg.icon className="size-4" aria-hidden />
            </div>
            <h3 className="mt-4 font-semibold text-text">{seg.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {seg.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </SectionShell>
  );
}