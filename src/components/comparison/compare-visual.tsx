"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { Assessment } from "@/types";
import { GradeBadge } from "@/components/shared/grade-badge";
import { useI18n } from "@/hooks/use-i18n";
import { Card, CardContent } from "@/components/ui/card";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function CompareVisual({
  assessments,
  language,
}: {
  assessments: Assessment[];
  language: "en" | "bn";
}) {
  const { pct, digits, tr } = useI18n();

  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {assessments.map((a, index) => (
        <motion.div key={a.id} variants={staggerItem}>
          <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-md">
            <div className="relative aspect-[4/3] overflow-hidden bg-accent-light">
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={a.imageSrc}
                  alt=""
                  fill
                  className="object-cover"
                  priority={index < 2}
                  loading={index < 2 ? "eager" : undefined}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </motion.div>
            </div>
            <CardContent className="pt-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-mono text-text-secondary">
                  {digits(a.id)}
                </p>
                <GradeBadge
                  grade={a.metrics.grade}
                  label={
                    language === "bn"
                      ? a.metrics.gradeLabelBn
                      : a.metrics.gradeLabelEn
                  }
                />
              </div>
              <p className={`text-sm ${language === "bn" ? "font-bn" : ""}`}>
                {language === "bn" ? a.sampleSourceBn : a.sampleSource}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs tabular">
                <span className="text-text-secondary">
                  {tr("Whole", "অখণ্ড")}
                </span>
                <span className="text-right font-medium">
                  {pct(a.metrics.wholeGrainPct)}
                </span>
                <span className="text-text-secondary">
                  {tr("Broken", "ভাঙা")}
                </span>
                <span className="text-right font-medium">
                  {pct(a.metrics.brokenGrainPct)}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
