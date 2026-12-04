"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import type { Assessment, GrainClass } from "@/types";
import { grainClassColors, grainClassLabels } from "@/lib/grain-colors";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

const ALL_CLASSES: GrainClass[] = [
  "whole",
  "broken",
  "impurity",
  "discoloured",
];

export function AnnotationViewer({
  assessment,
  language,
}: {
  assessment: Assessment;
  language: "en" | "bn";
}) {
  const { t, tr } = useI18n();
  const [layers, setLayers] = useState<Record<GrainClass, boolean>>({
    whole: true,
    broken: true,
    impurity: true,
    discoloured: true,
  });
  const [zoom, setZoom] = useState(1);

  const visible = useMemo(
    () =>
      assessment.annotations.filter((a) => layers[a.classification]),
    [assessment.annotations, layers],
  );

  const toggle = (key: GrainClass) =>
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        {ALL_CLASSES.map((key) => (
          <label
            key={key}
            className="flex items-center gap-2 text-sm cursor-pointer"
          >
            <Checkbox
              checked={layers[key]}
              onCheckedChange={() => toggle(key)}
            />
            <span
              className="size-2.5 rounded-full shrink-0"
              style={{ backgroundColor: grainClassColors[key] }}
            />
            <span className={language === "bn" ? "font-bn" : undefined}>
              {grainClassLabels[key][language]}
            </span>
          </label>
        ))}
        <div className="ml-auto flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
            aria-label={t.assess.zoomOut}
          >
            <ZoomOut className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setZoom((z) => Math.min(2, z + 0.25))}
            aria-label={t.assess.zoomIn}
          >
            <ZoomIn className="size-4" />
          </Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-accent-light/40 grain-grid">
        <div
          className="relative mx-auto aspect-[4/3] w-full max-w-2xl transition-transform origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          <Image
            src={assessment.imageSrc}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 640px"
            priority
          />
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {visible.map((a) => (
              <ellipse
                key={a.id}
                cx={a.x + a.width / 2}
                cy={a.y + a.height / 2}
                rx={a.width / 2}
                ry={a.height / 2}
                fill="none"
                stroke={grainClassColors[a.classification]}
                strokeWidth={0.35}
                className={cn(
                  a.classification === "impurity" && "stroke-dasharray-[1 0.8]",
                )}
              />
            ))}
          </svg>
        </div>
      </div>
      <p className="text-xs text-text-secondary">
        {tr(
          "Demo: predefined simulated grain segmentation — not real AI.",
          "ডেমো: পূর্বনির্ধারিত অনুবাদিত শস্য বিভাজন — বাস্তব AI নয়।",
        )}
      </p>
    </div>
  );
}