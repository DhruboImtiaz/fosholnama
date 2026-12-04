"use client";

import { motion } from "motion/react";
import { hardwareRoadmap } from "@/data/mock-hardware";
import { useI18n } from "@/hooks/use-i18n";

export function RoadmapTimeline({ bn }: { bn: boolean }) {
  const { digits } = useI18n();
  return (
    <ol className="relative border-l-2 border-border ml-3 space-y-6 pl-6">
      {hardwareRoadmap.map((item, i) => (
        <motion.li
          key={item.phase}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="relative"
        >
          <span className="absolute -left-[25px] top-1 flex size-4 items-center justify-center rounded-full bg-forest ring-4 ring-bg" />
          <p className="text-xs font-semibold text-accent tabular">{digits(item.phase)}</p>
          <p className="text-base font-semibold text-text mt-0.5">
            {bn ? item.titleBn : item.titleEn}
          </p>
          <p className="text-sm text-text-secondary mt-1">
            {bn ? item.detailBn : item.detailEn}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}