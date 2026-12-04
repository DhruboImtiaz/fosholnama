"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useApp } from "@/context/app-context";
import { useI18n } from "@/hooks/use-i18n";
import { demoSamples } from "@/data/mock-samples";
import { getAssessmentForScenario } from "@/data/mock-assessments";
import { grainClassColors } from "@/lib/grain-colors";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const STAGES = {
  en: [
    "Loading sample frame",
    "Detecting grain boundaries",
    "Classifying broken vs whole",
    "Estimating composition",
    "Computing indicative grade",
  ],
  bn: [
    "নমুনা ফ্রেম লোড",
    "দানার সীমানা শনাক্ত",
    "ভাঙা বনাম অখণ্ড শ্রেণিবদ্ধ",
    "গঠন অনুমান",
    "নির্দেশক গ্রেড গণনা",
  ],
};

export function AnalyzingView() {
  const router = useRouter();
  const { language, selectedSampleId, setActiveAssessment, t } = useApp();
  const { pct, tr } = useI18n();
  const sample = demoSamples.find((s) => s.id === selectedSampleId)!;
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [visibleGrains, setVisibleGrains] = useState(0);
  const stages = STAGES[language];

  const goResults = () => {
    const assessment = getAssessmentForScenario(selectedSampleId);
    setActiveAssessment(assessment);
    router.push(`/assess/results?id=${assessment.id}`);
  };

  useEffect(() => {
    const duration = 5000;
    const start = Date.now();
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pctVal = Math.min(100, (elapsed / duration) * 100);
      setProgress(pctVal);
      setStageIndex(Math.min(stages.length - 1, Math.floor(pctVal / (100 / stages.length))));
      setVisibleGrains(
        Math.min(
          sample.annotations.length,
          Math.floor((pctVal / 100) * sample.annotations.length),
        ),
      );
      if (elapsed >= duration) {
        window.clearInterval(tick);
        goResults();
      }
    }, 80);
    return () => window.clearInterval(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  const progressRounded = Math.round(progress);

  return (
    <div className="mx-auto max-w-xl space-y-6 text-center">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
        <Image src={sample.imageSrc} alt="" fill className="object-cover" />
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          {sample.annotations.slice(0, visibleGrains).map((a) => (
            <motion.ellipse
              key={a.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              cx={a.x + a.width / 2}
              cy={a.y + a.height / 2}
              rx={a.width / 2}
              ry={a.height / 2}
              fill="none"
              stroke={grainClassColors[a.classification]}
              strokeWidth={0.35}
            />
          ))}
        </svg>
        <motion.div
          className="absolute inset-x-0 h-0.5 bg-accent shadow-[0_0_12px_var(--accent)]"
          style={{ top: `${(progress % 100) * 0.85 + 5}%` }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      </div>
      <table className="sr-only">
        <caption>{t.assess.analyzing}</caption>
      </table>
      <div className="space-y-2 text-left">
        <p className="text-sm font-medium">
          <span className={language === "bn" ? "font-bn" : undefined}>
            {t.assess.analyzing}
          </span>
          <span className="text-text-secondary"> — {pct(progressRounded, 0)}</span>
        </p>
        <Progress value={progress} />
        <p
          className={`text-sm text-text-secondary ${language === "bn" ? "font-bn" : ""}`}
        >
          {stages[stageIndex]}
        </p>
      </div>
      <Button type="button" variant="ghost" onClick={goResults}>
        {t.common.skip}
      </Button>
      <p className="text-xs text-text-secondary">
        {tr(
          "Simulated analysis — no real ML model executed.",
          "সিমুলেটেড বিশ্লেষণ — কোনো বাস্তব ML মডেল চালানো হয়নি।",
        )}
      </p>
    </div>
  );
}