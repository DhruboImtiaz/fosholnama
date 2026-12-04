import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Language, QualityGrade } from "@/types";

const GRADE_LETTER_BN: Record<QualityGrade, string> = {
  A: "ক",
  B: "খ",
  C: "গ",
  D: "ঘ",
};

/** Short grade label, e.g. Grade A / গ্রেড ক */
export function formatGradeShort(
  grade: QualityGrade,
  locale: Language = "en",
): string {
  if (locale === "bn") return `গ্রেড ${GRADE_LETTER_BN[grade]}`;
  return `Grade ${grade}`;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

/** Convert ASCII digits in any string to Bengali digits when locale is bn. */
export function localizeDigits(
  value: string | number,
  locale: Language = "en",
): string {
  const text = String(value);
  if (locale !== "bn") return text;
  return text.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function intlLocale(locale: Language): string {
  return locale === "bn" ? "bn-BD" : "en-BD";
}

export function formatNumber(
  value: number,
  locale: Language = "en",
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: 2,
    ...options,
  }).format(value);
}

export function formatBDT(amount: number, locale: Language = "en"): string {
  const formatted = formatNumber(amount, locale, { maximumFractionDigits: 0 });
  return `৳${formatted}`;
}

export function formatPercent(
  value: number,
  locale: Language = "en",
  digits = 1,
): string {
  const formatted = formatNumber(value, locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${formatted}%`;
}

export function formatMm(
  value: number,
  locale: Language = "en",
  digits = 1,
): string {
  const formatted = formatNumber(value, locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return locale === "bn" ? `${formatted} মিমি` : `${formatted} mm`;
}

export function formatKg(value: number, locale: Language = "en"): string {
  const formatted = formatNumber(value, locale, { maximumFractionDigits: 0 });
  return locale === "bn" ? `${formatted} কেজি` : `${formatted} kg`;
}

export function formatDate(
  iso: string,
  locale: Language = "en",
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(new Date(iso));
}

export function formatDateTime(iso: string, locale: Language = "en"): string {
  return formatDate(iso, locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Pick English or Bengali copy based on active language. */
export function tr(locale: Language, en: string, bn: string): string {
  return locale === "bn" ? bn : en;
}
