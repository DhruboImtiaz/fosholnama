"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  GitCompare,
  Grid3X3,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import { GradeBadge } from "@/components/shared/grade-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { mockAssessments } from "@/data/mock-assessments";
import { commodities } from "@/data/commodities";
import { useI18n } from "@/hooks/use-i18n";
import { assessmentStatusLabel } from "@/lib/procurement-status";
import { cn } from "@/lib/utils";
import type { Assessment, AssessmentStatus, QualityGrade } from "@/types";

export default function HistoryPage() {
  const { bn, t, compareIds, setCompareIds, setActiveAssessment, n, digits } = useI18n();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<AssessmentStatus | "all">("all");
  const [grade, setGrade] = useState<QualityGrade | "all">("all");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [drawer, setDrawer] = useState<Assessment | null>(null);

  const filtered = useMemo(() => {
    return mockAssessments.filter((a) => {
      if (status !== "all" && a.status !== status) return false;
      if (grade !== "all" && a.metrics.grade !== grade) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        a.id.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.sampleSource.toLowerCase().includes(q)
      );
    });
  }, [query, status, grade]);

  const toggleCompare = (id: string) => {
    setCompareIds(
      compareIds.includes(id)
        ? compareIds.filter((x) => x !== id)
        : compareIds.length >= 3
          ? [...compareIds.slice(1), id]
          : [...compareIds, id],
    );
  };

  const compareCount =
    compareIds.length > 0
      ? ` (${n(compareIds.length, { maximumFractionDigits: 0 })})`
      : "";

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.history}
        description={t.history.description}
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" asChild>
              <Link href="/compare">
                <GitCompare className="size-4" />
                {t.common.compare}
                {compareCount}
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/assess">{t.common.newAssessment}</Link>
            </Button>
          </div>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center mb-6">
        <h2 className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.search}
            className="h-10 w-full rounded-lg border border-border bg-surface pl-10 pr-3 text-sm text-text"
          />
        </h2>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as AssessmentStatus | "all")}
          className="h-10 rounded-lg border border-border bg-surface px-3 text-sm"
        >
          <option value="all">{t.common.allStatuses}</option>
          <option value="completed">{assessmentStatusLabel("completed", t)}</option>
          <option value="draft">{assessmentStatusLabel("draft", t)}</option>
          <option value="archived">{assessmentStatusLabel("archived", t)}</option>
        </select>
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value as QualityGrade | "all")}
          className="h-10 rounded-lg border border-border bg-surface px-3 text-sm"
        >
          <option value="all">{t.common.allGrades}</option>
          {(["A", "B", "C", "D"] as const).map((g) => (
            <option key={g} value={g}>
              {bn ? `${t.common.grade} ${g}` : `Grade ${g}`}
            </option>
          ))}
        </select>
        <div className="flex rounded-lg border border-border p-0.5 bg-surface">
          <button
            type="button"
            onClick={() => setView("grid")}
            className={cn(
              "size-9 rounded-md flex items-center justify-center",
              view === "grid" && "bg-accent-light text-forest",
            )}
            aria-label={t.common.gridView}
          >
            <Grid3X3 className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setView("table")}
            className={cn(
              "size-9 rounded-md flex items-center justify-center",
              view === "table" && "bg-accent-light text-forest",
            )}
            aria-label={t.common.tableView}
          >
            <List className="size-4" />
          </button>
        </div>
      </div>

      {compareIds.length > 0 ? (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-accent-light/50 px-4 py-3 text-sm">
          <SlidersHorizontal className="size-4 text-forest" />
          <span className="text-text-secondary">{t.common.compareSelection}</span>
          {compareIds.map((id) => (
            <Badge key={id} variant="default">
              {digits(id)}
            </Badge>
          ))}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          description={t.history.noResultsHint}
          action={
            <Button variant="outline" onClick={() => { setQuery(""); setStatus("all"); setGrade("all"); }}>
              {t.common.resetFilters}
            </Button>
          }
        />
      ) : view === "grid" ? (
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((a, i) => (
            <AssessmentCard
              key={a.id}
              a={a}
              delay={i * 0.03}
              compared={compareIds.includes(a.id)}
              onOpen={() => setDrawer(a)}
              onCompare={() => toggleCompare(a.id)}
            />
          ))}
        </motion.div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-text-secondary">
                <th className="px-4 py-3 font-medium">{t.common.id}</th>
                <th className="px-4 py-3 font-medium">{t.common.date}</th>
                <th className="px-4 py-3 font-medium">{t.common.location}</th>
                <th className="px-4 py-3 font-medium">{t.common.grade}</th>
                <th className="px-4 py-3 font-medium">{t.common.price}</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <AssessmentTableRow
                  key={a.id}
                  a={a}
                  compared={compareIds.includes(a.id)}
                  onOpen={() => setDrawer(a)}
                  onCompare={() => toggleCompare(a.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AssessmentDrawer
        assessment={drawer}
        onClose={() => setDrawer(null)}
        onOpenFull={(a) => {
          setActiveAssessment(a);
          setDrawer(null);
        }}
        compared={drawer ? compareIds.includes(drawer.id) : false}
        onCompare={() => drawer && toggleCompare(drawer.id)}
      />
    </div>
  );
}

function AssessmentTableRow({
  a,
  compared,
  onOpen,
  onCompare,
}: {
  a: Assessment;
  compared: boolean;
  onOpen: () => void;
  onCompare: () => void;
}) {
  const { bn, t, bdt, dateTime, digits } = useI18n();
  const perKg = t.common.perKg;
  return (
    <tr className="border-b border-border last:border-0 hover:bg-accent-light/40">
      <td className="px-4 py-3 font-medium tabular">{digits(a.id)}</td>
      <td className="px-4 py-3 tabular text-text-secondary">{dateTime(a.date)}</td>
      <td className="px-4 py-3">{bn ? a.locationBn : a.location}</td>
      <td className="px-4 py-3">
        <GradeBadge grade={a.metrics.grade} label={bn ? a.metrics.gradeLabelBn : a.metrics.gradeLabelEn} />
      </td>
      <td className="px-4 py-3 tabular">
        {bdt(a.price.indicativeMin)}–{bdt(a.price.indicativeMax)}
        {perKg}
      </td>
      <td className="px-4 py-3 text-right space-x-2">
        <Button variant="ghost" size="sm" onClick={onOpen}>
          {t.common.view}
        </Button>
        <Button
          variant={compared ? "default" : "secondary"}
          size="sm"
          onClick={onCompare}
        >
          {t.common.compare}
        </Button>
      </td>
    </tr>
  );
}

function AssessmentCard({
  a,
  delay,
  compared,
  onOpen,
  onCompare,
}: {
  a: Assessment;
  delay: number;
  compared: boolean;
  onOpen: () => void;
  onCompare: () => void;
}) {
  const { bn, t, bdt, digits, language } = useI18n();
  const perKg = t.common.perKg;
  const commodity = commodities.find((c) => c.id === a.commodityId);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="overflow-hidden hover:border-accent/40 transition-colors">
        <button type="button" onClick={onOpen} className="w-full text-left">
          <div className="relative aspect-[16/10] bg-accent-light border-b border-border">
            <Image src={a.imageSrc} alt="" fill className="object-cover" />
            <Badge variant="demo" className="absolute top-3 right-3">
              {t.common.demo}
            </Badge>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-text tabular">{digits(a.id)}</p>
                <p className="text-xs text-text-secondary">
                  {bn ? commodity?.nameBn : commodity?.nameEn} · {bn ? a.locationBn : a.location}
                </p>
              </div>
              <GradeBadge grade={a.metrics.grade} language={language} />
            </div>
            <p className="text-sm tabular text-text">
              {bdt(a.price.indicativeMin)} – {bdt(a.price.indicativeMax)}
              <span className="text-text-secondary text-xs">{perKg}</span>
            </p>
          </div>
        </button>
        <div className="px-4 pb-4 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" onClick={onOpen}>
            {t.common.details}
          </Button>
          <Button variant={compared ? "default" : "secondary"} size="sm" onClick={onCompare}>
            <GitCompare className="size-3.5" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function AssessmentDrawer({
  assessment,
  onClose,
  onOpenFull,
  compared,
  onCompare,
}: {
  assessment: Assessment | null;
  onClose: () => void;
  onOpenFull: (a: Assessment) => void;
  compared: boolean;
  onCompare: () => void;
}) {
  const { bn, t, pct, digits } = useI18n();

  return (
    <AnimatePresence>
      {assessment ? (
        <>
          <motion.button
            type="button"
            aria-label={t.common.close}
            className="fixed inset-0 z-50 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className={cn(
              "fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface border-l border-border shadow-soft flex flex-col",
              bn && "font-bn",
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            <div className="flex items-center justify-between h-14 px-4 border-b border-border">
              <h2 className="font-semibold tabular">{digits(assessment.id)}</h2>
              <button type="button" onClick={onClose} className="size-9 rounded-lg hover:bg-accent-light inline-flex items-center justify-center">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="relative aspect-video rounded-lg bg-accent-light border border-border">
                <Image src={assessment.imageSrc} alt="" fill className="object-cover" />
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-text-secondary">{t.common.location}</dt>
                  <dd className="font-medium">{bn ? assessment.locationBn : assessment.location}</dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.common.source}</dt>
                  <dd className="font-medium">{bn ? assessment.sampleSourceBn : assessment.sampleSource}</dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.common.whole}</dt>
                  <dd className="font-medium tabular">{pct(assessment.metrics.wholeGrainPct)}</dd>
                </div>
                <div>
                  <dt className="text-text-secondary">{t.common.broken}</dt>
                  <dd className="font-medium tabular">{pct(assessment.metrics.brokenGrainPct)}</dd>
                </div>
              </dl>
              <p className="text-sm text-text-secondary">{bn ? assessment.notesBn : assessment.notesEn}</p>
            </div>
            <div className="p-4 border-t border-border flex gap-2">
              <Button className="flex-1" onClick={() => onOpenFull(assessment)}>
                {t.common.view}
              </Button>
              <Button variant={compared ? "default" : "secondary"} onClick={onCompare}>
                <GitCompare className="size-4" />
                {t.common.compare}
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}