"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  delta,
  deltaPositive,
  icon: Icon,
  spark,
  delay = 0,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  icon: LucideIcon;
  spark?: number[];
  delay?: number;
}) {
  const max = spark ? Math.max(...spark) : 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
      className="bg-surface border border-border rounded-xl p-5 shadow-soft"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-text-secondary mb-2">{label}</p>
          <p className="text-[28px] sm:text-[32px] font-semibold tabular tracking-tight text-text leading-none">
            {value}
          </p>
          {delta ? (
            <p
              className={cn(
                "mt-2 text-xs tabular font-medium",
                deltaPositive ? "text-success" : "text-error",
              )}
            >
              {delta}
            </p>
          ) : null}
        </div>
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: delay + 0.12, duration: 0.35, ease: easeOut }}
          className="size-9 rounded-lg bg-accent-light text-forest flex items-center justify-center shrink-0"
        >
          <Icon className="size-4" aria-hidden />
        </motion.div>
      </div>
      {spark ? (
        <div className="mt-4 flex h-8 items-end gap-0.5" aria-hidden>
          {spark.map((v, i) => (
            <motion.div
              key={i}
              className="flex-1 origin-bottom rounded-sm bg-accent/35"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: delay + 0.15 + i * 0.03,
                duration: 0.4,
                ease: easeOut,
              }}
              style={{ height: `${Math.max(12, (v / max) * 100)}%` }}
            />
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}
