"use client";

import { motion } from "motion/react";

export function StationDiagram({ locale }: { locale: "en" | "bn" }) {
  const bn = locale === "bn";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative aspect-[16/10] w-full rounded-xl border border-border bg-gradient-to-br from-accent-light/60 to-surface overflow-hidden"
    >
      <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden>
        <rect x="40" y="180" width="320" height="12" rx="4" fill="#C5D4CB" />
        <rect x="60" y="60" width="280" height="120" rx="12" fill="#E8F0EB" stroke="#34785A" strokeWidth="2" />
        <rect x="80" y="95" width="120" height="70" rx="6" fill="#174B3B" opacity="0.15" />
        <circle cx="200" cy="45" r="28" fill="#C5A56A" opacity="0.35" />
        <circle cx="200" cy="45" r="18" fill="#FFF8E8" stroke="#C5A56A" strokeWidth="2" />
        <rect x="230" y="100" width="90" height="55" rx="8" fill="#FFFFFF" stroke="#E2E7E2" />
        <path d="M250 115 L270 130 L250 145" stroke="#174B3B" strokeWidth="2" fill="none" />
        <rect x="295" y="108" width="12" height="40" rx="3" fill="#66736D" />
        <text x="140" y="135" textAnchor="middle" className="fill-forest text-[11px] font-medium">
          {bn ? "নমুনা ট্রে" : "Sample tray"}
        </text>
        <text x="200" y="48" textAnchor="middle" className="fill-[#8a6d35] text-[9px]">
          LED
        </text>
        <text x="275" y="133" textAnchor="middle" className="fill-forest text-[9px]">
          {bn ? "ফোন" : "Phone"}
        </text>
      </svg>
      <p className="absolute bottom-3 right-3 text-[10px] text-text-secondary bg-surface/90 px-2 py-1 rounded border border-border">
        {bn ? "ধারণাগত ডায়াগ্রাম" : "Concept diagram"}
      </p>
    </motion.div>
  );
}