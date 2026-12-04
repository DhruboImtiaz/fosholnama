"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { mockMarketPrices } from "@/data/mock-market";
import { useI18n } from "@/hooks/use-i18n";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { MarketPrice } from "@/types";
import {
  MARKET_MAP_POINTS,
  priceHeatColor,
  projectToPercent,
} from "./bangladesh-outline";

export function MarketRegionMap({
  selectedRegion,
  onSelect,
}: {
  selectedRegion: string;
  onSelect: (region: string) => void;
}) {
  const { bn, t, bdt, pct } = useI18n();
  const [hovered, setHovered] = useState<string | null>(null);

  const priceByRegion = Object.fromEntries(
    mockMarketPrices.map((p) => [p.region, p]),
  ) as Record<string, MarketPrice>;

  const values = mockMarketPrices.map((p) => p.wholesale);
  const minPrice = Math.min(...values);
  const maxPrice = Math.max(...values);

  const points = MARKET_MAP_POINTS.map((p) => ({
    ...p,
    ...projectToPercent(p.lat, p.lon),
  }));

  const activeName = hovered ?? selectedRegion;
  const activePoint =
    points.find((p) => p.nameEn === activeName) ??
    points.find((p) => p.nameEn === selectedRegion);
  const activePrice = activePoint
    ? priceByRegion[activePoint.nameEn]
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-soft"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 48% 42%, #E8F2EB 0%, #F4F7F5 48%, #E6EEF2 100%)",
        }}
      />

      <div
        className="relative z-[1] mx-auto w-full max-w-[520px] px-3 py-4 sm:px-5 sm:py-5"
        role="img"
        aria-label={t.market.mapAria}
      >
        <div className="relative aspect-[1920/2609] w-full">
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            <Image
              src="/maps/bangladesh-adm.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-contain map-theme-tint"
            />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-55"
              style={{
                background:
                  "linear-gradient(160deg, #C5DCCE 0%, #A8C8B6 42%, #8FB5A3 100%)",
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse at 55% 40%, rgba(255,255,255,0.55), transparent 65%)",
              }}
              aria-hidden
            />
          </div>

          {points.map((r) => {
            const price = priceByRegion[r.nameEn];
            const active = selectedRegion === r.nameEn;
            const isHover = hovered === r.nameEn;
            const up = (price?.trendPct ?? 0) >= 0;
            const tip = price
              ? `${bn ? r.nameBn : r.nameEn}: ${bdt(price.wholesale)} (${price.trendPct >= 0 ? "+" : ""}${pct(price.trendPct)})`
              : bn
                ? r.nameBn
                : r.nameEn;

            return (
              <div key={r.id} className="contents">
                <button
                  type="button"
                  className="absolute z-[2] -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                  style={{ left: `${r.x}%`, top: `${r.y}%` }}
                  onClick={() => onSelect(r.nameEn)}
                  onMouseEnter={() => setHovered(r.nameEn)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(r.nameEn)}
                  onBlur={() => setHovered(null)}
                  aria-label={tip}
                  aria-pressed={active}
                >
                  {price ? (
                    <span
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height] duration-200"
                      style={{
                        width: active || isHover ? 56 : 40,
                        height: active || isHover ? 56 : 40,
                        background: priceHeatColor(
                          price.wholesale,
                          minPrice,
                          maxPrice,
                          active || isHover ? 0.5 : 0.32,
                        ),
                      }}
                      aria-hidden
                    />
                  ) : null}

                  {(active || isHover) && (
                    <span
                      className="pointer-events-none absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-forest/35"
                      aria-hidden
                    />
                  )}

                  <motion.span
                    className={cn(
                      "relative z-[1] flex items-center justify-center rounded-full border-2 shadow-soft",
                      active
                        ? "size-4 border-gold bg-forest"
                        : "size-3 border-forest bg-white",
                    )}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span
                      className={cn(
                        "rounded-full",
                        active
                          ? "size-1.5 bg-gold"
                          : up
                            ? "size-1 bg-accent"
                            : "size-1 bg-text-secondary",
                      )}
                    />
                  </motion.span>
                </button>

                <span
                  className={cn(
                    "pointer-events-none absolute z-[2] -translate-y-1/2 whitespace-nowrap text-[10px] leading-none sm:text-[11px]",
                    bn && "font-bn",
                    active
                      ? "font-semibold text-forest-deep"
                      : "font-medium text-[#3F4E47]",
                    r.anchor === "middle" &&
                      "-translate-x-1/2 text-center",
                    r.anchor === "end" && "-translate-x-full text-right",
                    r.anchor === "start" && "text-left",
                  )}
                  style={{
                    left: `${r.x + r.labelDx}%`,
                    top: `${r.y + r.labelDy}%`,
                  }}
                >
                  {bn ? r.nameBn : r.nameEn}
                </span>
              </div>
            );
          })}

          <p
            className={cn(
              "pointer-events-none absolute bottom-[7%] left-[48%] -translate-x-1/2 text-[9px] font-medium tracking-wide text-[#4A6A7A]/70 sm:text-[10px]",
              bn && "font-bn",
            )}
          >
            {bn ? "বঙ্গোপসাগর" : "Bay of Bengal"}
          </p>
        </div>
      </div>

      {activePoint && activePrice ? (
        <motion.div
          key={activePoint.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute top-3 right-3 z-[3] min-w-[152px] rounded-xl border border-border bg-surface/95 px-3.5 py-3 shadow-soft backdrop-blur-sm"
        >
          <p className={cn("text-xs text-text-secondary", bn && "font-bn")}>
            {bn ? activePoint.nameBn : activePoint.nameEn}
          </p>
          <p className="mt-1 text-lg font-semibold tabular tracking-tight text-forest">
            {bdt(activePrice.wholesale)}
            <span className="ml-1 text-xs font-medium text-text-secondary">
              /{bn ? "কেজি" : "kg"}
            </span>
          </p>
          <p
            className={cn(
              "mt-1 text-xs font-medium tabular",
              activePrice.trendPct >= 0 ? "text-success" : "text-error",
            )}
          >
            {activePrice.trendPct >= 0 ? "+" : ""}
            {pct(activePrice.trendPct)}{" "}
            <span className="font-normal text-text-secondary">
              {bn ? "প্রবণতা" : "trend"}
            </span>
          </p>
        </motion.div>
      ) : null}

      <div className="absolute bottom-3 left-3 z-[3] rounded-lg border border-border bg-surface/95 px-3 py-2 text-xs shadow-soft backdrop-blur-sm">
        <p className={cn("text-text-secondary", bn && "font-bn")}>
          {t.market.selectRegion}
        </p>
        <p className="mt-0.5 font-medium tabular text-text">
          {t.market.simulatedWholesale}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-[10px] tabular text-text-secondary">
            {bdt(minPrice)}
          </span>
          <div
            className="h-1.5 w-20 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #D6E8DC 0%, #8CB89A 45%, #346E56 100%)",
            }}
            aria-hidden
          />
          <span className="text-[10px] tabular text-text-secondary">
            {bdt(maxPrice)}
          </span>
        </div>
        <p className="mt-1.5 max-w-[220px] text-[10px] leading-snug text-text-secondary">
          {bn
            ? "বাংলাদেশ অবস্থান মানচিত্র · স্থানীয় সম্পদ — বাহ্যিক মানচিত্র API নেই।"
            : "Bangladesh location map · local asset — no external map APIs."}
        </p>
      </div>
    </motion.div>
  );
}
