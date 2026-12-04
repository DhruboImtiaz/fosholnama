"use client";

import { useApp } from "@/context/app-context";
import {
  formatBDT,
  formatDate,
  formatDateTime,
  formatKg,
  formatMm,
  formatNumber,
  formatPercent,
  localizeDigits,
  tr,
} from "@/lib/utils";

/** Locale-aware copy + number helpers for components. */
export function useI18n() {
  const app = useApp();
  const { language, t } = app;
  const bn = language === "bn";

  return {
    ...app,
    bn,
    tr: (en: string, bnText: string) => tr(language, en, bnText),
    n: (value: number, options?: Intl.NumberFormatOptions) =>
      formatNumber(value, language, options),
    digits: (value: string | number) => localizeDigits(value, language),
    bdt: (amount: number) => formatBDT(amount, language),
    pct: (value: number, digits = 1) => formatPercent(value, language, digits),
    mm: (value: number, digits = 1) => formatMm(value, language, digits),
    kg: (value: number) => formatKg(value, language),
    date: (iso: string, options?: Intl.DateTimeFormatOptions) =>
      formatDate(iso, language, options),
    dateTime: (iso: string) => formatDateTime(iso, language),
    t,
  };
}
