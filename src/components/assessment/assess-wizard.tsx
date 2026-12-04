"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera,
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Upload,
  Wheat,
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { commodities } from "@/data/commodities";
import { demoSamples } from "@/data/mock-samples";
import type { CommodityId } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STEPS = ["commodity", "prep", "capture", "checks"] as const;

const PREP_GOOD = {
  en: [
    "Spread grains in a single layer on a neutral mat",
    "Use even, diffuse daylight — avoid harsh shadows",
    "Keep camera parallel to the sample surface",
    "Fill at least 70% of the frame with grains",
  ],
  bn: [
    "নিরপেক্ষ ম্যাটে এক স্তরে দানা ছড়িয়ে দিন",
    "সমান, নরম দিনের আলো ব্যবহার করুন — কঠোর ছায়া এড়িয়ে চলুন",
    "ক্যামেরা নমুনার সমান্তরাল রাখুন",
    "ফ্রেমের কমপক্ষে ৭০% দানায় পূর্ণ করুন",
  ],
};

const PREP_BAD = {
  en: [
    "Stacked piles hiding broken grains underneath",
    "Strong side lighting creating false discolouration",
    "Motion blur from handheld capture",
    "Mixed background objects counted as impurities",
  ],
  bn: [
    "গাদা দানায় নিচের ভাঙা দানা লুকানো",
    "পাশের আলোতে ভুয়া বিবর্ণতা",
    "হাতে ধরে তোলায় মোশন ব্লার",
    "পটভূমির বস্তু অপদ্রব্য হিসেবে গণনা",
  ],
};

const IMAGE_CHECKS = {
  en: [
    "Lighting uniformity",
    "Focus sharpness",
    "Frame coverage",
    "Background separation",
    "Colour balance",
  ],
  bn: [
    "আলোর সমানতা",
    "ফোকাস তীক্ষ্ণতা",
    "ফ্রেম কভারেজ",
    "পটভূমি পৃথকীকরণ",
    "রঙ ভারসাম্য",
  ],
};

export function AssessWizard() {
  const router = useRouter();
  const { language, t, setSelectedSampleId, prefs } = useApp();
  const [step, setStep] = useState(0);
  const [commodityId, setCommodityId] = useState<CommodityId>(prefs.commodity);
  const [sampleId, setSampleId] = useState<"premium" | "mixed" | "broken">(
    "premium",
  );
  const [fileNotice, setFileNotice] = useState(false);
  const [checksDone, setChecksDone] = useState(0);
  const checkCount = IMAGE_CHECKS.en.length;

  useEffect(() => {
    if (step !== 3) return;
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setChecksDone(count);
      if (count >= checkCount) window.clearInterval(timer);
    }, 550);
    return () => window.clearInterval(timer);
  }, [step, checkCount]);

  const finish = useCallback(() => {
    setSelectedSampleId(sampleId);
    router.push("/assess/analyzing");
  }, [router, sampleId, setSelectedSampleId]);

  const stepLabels = [
    t.assess.stepCommodity,
    t.assess.stepPrep,
    t.assess.stepCapture,
    t.assess.stepChecks,
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <nav aria-label="Progress" className="flex gap-2">
        {stepLabels.map((label, i) => (
          <div
            key={STEPS[i]}
            className={cn(
              "flex-1 rounded-lg border px-2 py-2 text-center text-xs font-medium transition-colors",
              i === step
                ? "border-accent bg-accent-light text-forest"
                : i < step
                  ? "border-border text-text-secondary"
                  : "border-border/60 text-text-secondary/70",
            )}
          >
            <span className={language === "bn" ? "font-bn" : undefined}>
              {label}
            </span>
          </div>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.25 }}
        >
          {step === 0 ? (
            <Card>
              <CardContent className="pt-6 space-y-4">
                <p className="text-sm text-text-secondary">
                  {language === "bn"
                    ? "ডেমোতে চাল সম্পূর্ণ সক্রিয়; অন্যান্য পণ্য শীঘ্রই।"
                    : "Milled rice is fully available in the demo; other commodities coming soon."}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {commodities.map((c) => {
                    const selected = commodityId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={!c.demoReady}
                        onClick={() => c.demoReady && setCommodityId(c.id)}
                        className={cn(
                          "text-left rounded-xl border p-4 transition-all",
                          selected
                            ? "border-accent bg-accent-light ring-2 ring-accent/30"
                            : "border-border hover:border-accent/40",
                          !c.demoReady && "opacity-55 cursor-not-allowed",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "font-semibold",
                              language === "bn" && "font-bn",
                            )}
                          >
                            {language === "bn" ? c.nameBn : c.nameEn}
                          </span>
                          {c.demoReady ? (
                            <Badge variant="success" className="text-[10px]">
                              {language === "bn" ? "ডেমো" : "Demo"}
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-[10px]">
                              {language === "bn" ? "শীঘ্রই" : "Soon"}
                            </Badge>
                          )}
                        </div>
                        <p
                          className={cn(
                            "mt-2 text-xs text-text-secondary line-clamp-2",
                            language === "bn" && "font-bn",
                          )}
                        >
                          {language === "bn" ? c.descriptionBn : c.descriptionEn}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : null}

          {step === 1 ? <PrepStep language={language} /> : null}

          {step === 2 ? (
            <Card>
              <CardContent className="pt-6 space-y-5">
                <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-dashed border-accent/50 bg-forest-deep/90">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/90 gap-2">
                    <Camera className="size-10" />
                    <p className="text-sm font-medium">
                      {language === "bn"
                        ? "সিমুলেটেড ক্যামেরা ভিউ"
                        : "Simulated camera view"}
                    </p>
                    <p className="text-xs text-white/70 px-6 text-center">
                      {language === "bn"
                        ? "প্রোটোটাইপে লাইভ ক্যামেরা নেই — ডেমো নমুনা বেছে নিন।"
                        : "No live camera in prototype — pick a demo sample below."}
                    </p>
                  </div>
                  <div className="absolute inset-8 border border-white/30 rounded-lg pointer-events-none" />
                </div>
                <CaptureGallery
                  language={language}
                  sampleId={sampleId}
                  setSampleId={setSampleId}
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFileNotice(true)}
                  >
                    <Upload className="size-4" />
                    {language === "bn" ? "ফাইল আপলোড" : "Upload file"}
                  </Button>
                  {fileNotice ? (
                    <p className="text-sm text-warning flex items-center gap-2 w-full">
                      <CircleAlert className="size-4 shrink-0" />
                      {language === "bn"
                        ? "প্রোটোটাইপে ফাইল আপলোড উপলব্ধ নয় — ডেমো গ্যালারি ব্যবহার করুন।"
                        : "File upload unavailable in prototype — use the demo gallery."}
                    </p>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ) : null}

          {step === 3 ? (
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
                  <Image
                    src={demoSamples.find((s) => s.id === sampleId)!.imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
                <ul className="space-y-2">
                  {IMAGE_CHECKS[language].map((label, i) => {
                    const done = i < checksDone;
                    return (
                      <motion.li
                        key={label}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: done ? 1 : 0.6 }}
                        className="flex items-center gap-3 rounded-lg border border-border px-3 py-2"
                      >
                        {done ? (
                          <CircleCheck className="size-5 text-success shrink-0" />
                        ) : (
                          <span className="size-5 rounded-full border-2 border-border shrink-0" />
                        )}
                        <span className={language === "bn" ? "font-bn text-sm" : "text-sm"}>
                          {label}
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          ) : null}
        </motion.div>
      </AnimatePresence>

      <WizardNav
        step={step}
        setStep={setStep}
        setChecksDone={setChecksDone}
        checksDone={checksDone}
        finish={finish}
        language={language}
        t={t}
      />
    </div>
  );
}

function PrepStep({ language }: { language: "en" | "bn" }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="border-success/30">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-success flex items-center gap-2 mb-3">
            <Check className="size-4" />
            {language === "bn" ? "ভালো প্রস্তুতি" : "Good preparation"}
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            {PREP_GOOD[language].map((item) => (
              <li key={item} className={language === "bn" ? "font-bn" : undefined}>
                • {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card className="border-error/30">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-error flex items-center gap-2 mb-3">
            <CircleAlert className="size-4" />
            {language === "bn" ? "এড়িয়ে চলুন" : "Avoid"}
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            {PREP_BAD[language].map((item) => (
              <li key={item} className={language === "bn" ? "font-bn" : undefined}>
                • {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function CaptureGallery({
  language,
  sampleId,
  setSampleId,
}: {
  language: "en" | "bn";
  sampleId: "premium" | "mixed" | "broken";
  setSampleId: (id: "premium" | "mixed" | "broken") => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium mb-3 flex items-center gap-2">
        <Wheat className="size-4 text-accent" />
        {language === "bn" ? "ডেমো নমুনা গ্যালারি" : "Demo sample gallery"}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {demoSamples.map((s, i) => (
          <motion.button
            key={s.id}
            type="button"
            onClick={() => setSampleId(s.id)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.06, duration: 0.35 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "rounded-xl border overflow-hidden text-left transition-[border-color,box-shadow] duration-200",
              sampleId === s.id
                ? "border-accent ring-2 ring-accent/25 shadow-soft"
                : "border-border hover:border-accent/40",
            )}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-accent-light">
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <Image src={s.imageSrc} alt="" fill className="object-cover" />
              </motion.div>
            </div>
            <SampleCaption language={language} sample={s} />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function SampleCaption({
  language,
  sample,
}: {
  language: "en" | "bn";
  sample: (typeof demoSamples)[number];
}) {
  return (
    <p className="p-2 text-xs font-medium">
      <span className={language === "bn" ? "font-bn" : undefined}>
        {language === "bn" ? sample.nameBn : sample.nameEn}
      </span>
    </p>
  );
}

function WizardNav({
  step,
  setStep,
  setChecksDone,
  checksDone,
  finish,
  language,
  t,
}: {
  step: number;
  setStep: (n: number) => void;
  setChecksDone: (n: number) => void;
  checksDone: number;
  finish: () => void;
  language: "en" | "bn";
  t: { common: { back: string; continue: string }; assess: { startAnalysis: string } };
}) {
  const checksComplete = checksDone >= IMAGE_CHECKS.en.length;
  return (
    <div className="flex justify-between gap-3">
      <Button
        type="button"
        variant="outline"
        disabled={step === 0}
        onClick={() => setStep(step - 1)}
      >
        {t.common.back}
      </Button>
      {step < 3 ? (
        <Button
          type="button"
          onClick={() => {
            const next = step + 1;
            if (next === 3) setChecksDone(0);
            setStep(next);
          }}
        >
          {t.common.continue}
          <ChevronRight className="size-4" />
        </Button>
      ) : (
        <Button type="button" disabled={!checksComplete} onClick={finish}>
          {t.assess.startAnalysis}
          <ChevronRight className="size-4" />
        </Button>
      )}
    </div>
  );
}