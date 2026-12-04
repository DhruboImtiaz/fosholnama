"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useI18n } from "@/hooks/use-i18n";

const outlines = [
  { left: "16%", top: "20%", w: "13%", h: "21%" },
  { left: "40%", top: "34%", w: "11%", h: "17%" },
  { left: "57%", top: "26%", w: "12%", h: "19%" },
  { left: "28%", top: "52%", w: "12%", h: "18%" },
  { left: "64%", top: "48%", w: "10%", h: "15%" },
];

/** Product visual shown below the hero — not part of the first viewport. */
export function HeroPreview() {
  const { t, bn, pct, tr } = useI18n();
  const m = t.marketing;

  return (
    <section
      className={`relative overflow-hidden border-b border-border/80 bg-bg ${bn ? "font-bn" : ""}`}
      aria-label={m.heroPreviewAlt}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-border bg-forest-deep"
        >
          <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/11]">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.04 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/samples/rice-premium.jpg"
                alt={m.heroPreviewAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-tr from-forest-deep/30 via-transparent to-transparent" />
            {outlines.map((o, i) => (
              <motion.span
                key={i}
                className="absolute rounded-[999px] border border-gold/80 bg-gold/15"
                style={{
                  left: o.left,
                  top: o.top,
                  width: o.w,
                  height: o.h,
                }}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {m.heroPreviewAnalysis}
          </p>
          <h2
            className={`mt-3 text-balance text-2xl font-semibold tracking-tight text-text sm:text-3xl ${bn ? "" : "font-display"}`}
          >
            {m.heroPreviewTitle}
          </h2>
          <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-text-secondary sm:text-base">
            {m.heroPreviewLead}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <dt className="text-xs text-text-secondary">{m.heroPreviewWhole}</dt>
              <dd className="mt-1 text-xl font-semibold tabular text-success sm:text-2xl">
                {pct(86, 0)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-text-secondary">{m.heroPreviewBroken}</dt>
              <dd className="mt-1 text-xl font-semibold tabular text-warning sm:text-2xl">
                {pct(11, 0)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-text-secondary">{m.heroPreviewRange}</dt>
              <dd className="mt-1 text-xl font-semibold tabular text-text sm:text-2xl">
                {tr("৳70–74", "৳৭০–৭৪")}
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
