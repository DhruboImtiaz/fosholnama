import type { GrainClass } from "@/types";
import { chartColors } from "@/components/charts/chart-theme";

export const grainClassColors: Record<GrainClass, string> = {
  whole: chartColors.whole,
  broken: chartColors.broken,
  impurity: chartColors.impurity,
  discoloured: chartColors.discoloured,
};

export const grainClassLabels: Record<
  GrainClass,
  { en: string; bn: string }
> = {
  whole: { en: "Whole grain", bn: "অখণ্ড দানা" },
  broken: { en: "Broken grain", bn: "ভাঙা দানা" },
  impurity: { en: "Impurity", bn: "অপদ্রব্য" },
  discoloured: { en: "Discoloured", bn: "বিবর্ণ" },
};