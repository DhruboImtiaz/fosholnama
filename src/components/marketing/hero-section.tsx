"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { bn, t } = useI18n();
  const m = t.marketing;

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-forest-deep text-white">
      {/* Full-bleed visual plane */}
      <div className="absolute inset-0" aria-hidden>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.16 }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <Image
            src="/samples/rice-premium.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[68%_40%] opacity-75"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/78 to-forest-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/25 to-forest-deep/45" />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-[1] mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-6 sm:pb-20">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="font-bn text-[clamp(3.5rem,11vw,7rem)] font-semibold leading-[0.92] tracking-tight text-white"
          >
            {t.brandBn}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            className={`mt-6 max-w-xl text-balance text-[clamp(1.7rem,3.5vw,2.5rem)] font-medium leading-snug tracking-tight text-white ${bn ? "font-bn" : "font-display"}`}
          >
            {m.heroHeadline1} {m.heroHeadline2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className={`mt-5 max-w-md text-pretty text-base leading-relaxed text-white/72 sm:text-lg ${bn ? "font-bn" : ""}`}
          >
            {m.heroBody}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              size="lg"
              variant="gold"
              className={`group ${bn ? "font-bn" : ""}`}
              asChild
            >
              <Link href="/assess">
                {m.heroCtaDemo}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </Button>
            <Button
              size="lg"
              className={`border border-white/25 bg-white/10 text-white hover:bg-white/16 ${bn ? "font-bn" : ""}`}
              asChild
            >
              <Link href="/dashboard">{m.heroCtaExplore}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
