"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Package, X, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GradeBadge } from "@/components/shared/grade-badge";
import { mockAssessments } from "@/data/mock-assessments";
import { mockSuppliers } from "@/data/mock-suppliers";
import { procurementTimeline } from "@/data/mock-procurement";
import { useI18n } from "@/hooks/use-i18n";
import { procurementStatusLabel } from "@/lib/procurement-status";
import { cn } from "@/lib/utils";
import type { ProcurementRecord, ProcurementStatus } from "@/types";

const statusVariant: Record<
  ProcurementStatus,
  "warning" | "default" | "success" | "error" | "outline"
> = {
  pending: "warning",
  "in-review": "outline",
  approved: "success",
  rejected: "error",
  received: "default",
};

export function BatchDrawer({
  record,
  onClose,
  onStatus,
}: {
  record: ProcurementRecord | null;
  onClose: () => void;
  onStatus: (id: string, status: ProcurementStatus) => void;
}) {
  const { bn, t, bdt, kg, dateTime } = useI18n();
  const perKg = t.common.perKg;

  const supplier = record
    ? mockSuppliers.find((s) => s.id === record.supplierId)
    : null;
  const assessment = record
    ? mockAssessments.find((a) => a.id === record.assessmentId)
    : null;

  return (
    <AnimatePresence>
      {record ? (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-50 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label={t.common.close}
          />
          <motion.aside
            className={cn(
              "fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-surface border-l border-border flex flex-col",
              bn && "font-bn",
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            <div className="flex items-center justify-between h-14 px-5 border-b border-border">
              <div>
                <p className="font-semibold tabular">{record.id}</p>
                <p className="text-xs text-text-secondary">{record.batchLabel}</p>
              </div>
              <button type="button" onClick={onClose} className="size-9 rounded-lg hover:bg-accent-light inline-flex items-center justify-center">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="flex flex-wrap gap-2">
                <PoStatusBadge status={record.status} />
                <Badge variant="demo">{t.common.simulatedApproval}</Badge>
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-text-secondary">{t.common.supplier}</dt>
                  <dd className="font-medium">{bn ? supplier?.nameBn : supplier?.name}</dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.common.quantity}</dt>
                  <dd className="font-medium tabular">{kg(record.quantityKg)}</dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.procurement.offered}</dt>
                  <dd className="font-medium tabular">
                    {bdt(record.offeredPricePerKg)}
                    {perKg}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.procurement.assessed}</dt>
                  <dd className="font-medium tabular">
                    {bdt(record.assessedPricePerKg)}
                    {perKg}
                  </dd>
                </div>
              </dl>
              {assessment ? (
                <div className="rounded-lg border border-border p-4 bg-bg/50">
                  <p className="text-xs text-text-secondary mb-2">{t.procurement.linkedAssessment}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-medium tabular">{assessment.id}</span>
                    <GradeBadge
                      grade={assessment.metrics.grade}
                      label={bn ? assessment.metrics.gradeLabelBn : assessment.metrics.gradeLabelEn}
                    />
                  </div>
                  <p className="text-sm text-text-secondary mt-2">
                    {bn ? assessment.notesBn : assessment.notesEn}
                  </p>
                </div>
              ) : null}
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Clock className="size-4" />
                  {t.common.timeline}
                </h3>
                <ul className="space-y-3 border-l-2 border-border ml-2 pl-4">
                  {procurementTimeline.map((step, i) => (
                    <li key={i} className="text-sm relative">
                      <span className="absolute -left-[21px] top-1.5 size-2.5 rounded-full bg-forest" />
                      <p className="font-medium">{bn ? step.labelBn : step.labelEn}</p>
                      <p className="text-xs text-text-secondary tabular">
                        {dateTime(step.at)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-5 border-t border-border space-y-2">
              <p className="text-xs text-text-secondary">{t.common.actionsLocalOnly}</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  disabled={record.status === "approved"}
                  onClick={() => onStatus(record.id, "approved")}
                >
                  <Check className="size-4" />
                  {t.common.approve}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  disabled={record.status === "rejected"}
                  onClick={() => onStatus(record.id, "rejected")}
                >
                  <XCircle className="size-4" />
                  {t.common.reject}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={record.status === "received"}
                  onClick={() => onStatus(record.id, "received")}
                >
                  <Package className="size-4" />
                  {t.common.markReceived}
                </Button>
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

export function PoStatusBadge({ status }: { status: ProcurementStatus }) {
  const { t, bn } = useI18n();
  return (
    <Badge variant={statusVariant[status]} className={cn(!bn && "capitalize")}>
      {procurementStatusLabel(status, t)}
    </Badge>
  );
}