import type { TranslationTree } from "@/data/translations";
import type { ProcurementStatus } from "@/types";

export function procurementStatusLabel(
  status: ProcurementStatus,
  t: TranslationTree,
): string {
  const map: Record<ProcurementStatus, keyof TranslationTree["status"]> = {
    pending: "pending",
    "in-review": "inReview",
    approved: "approved",
    rejected: "rejected",
    received: "received",
  };
  return t.status[map[status]];
}

export function assessmentStatusLabel(
  status: "completed" | "draft" | "archived",
  t: TranslationTree,
): string {
  return t.status[status];
}