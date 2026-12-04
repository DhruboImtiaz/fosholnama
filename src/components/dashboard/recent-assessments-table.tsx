"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradeBadge } from "@/components/shared/grade-badge";
import { mockAssessments } from "@/data/mock-assessments";
import { useI18n } from "@/hooks/use-i18n";
import { formatGradeShort } from "@/lib/utils";
import type { Assessment, QualityGrade } from "@/types";

type SortKey = "date" | "whole" | "broken" | "price" | "grade";

const PAGE_SIZE = 5;

function SortIcon({
  active,
  dir,
}: {
  active: boolean;
  dir: "asc" | "desc";
}) {
  if (!active) return <ArrowUpDown className="size-3 opacity-40" />;
  return dir === "asc" ? (
    <ArrowUp className="size-3" />
  ) : (
    <ArrowDown className="size-3" />
  );
}

export function RecentAssessmentsTable() {
  const { language, t, n, pct, bdt, digits, date, tr } = useI18n();
  const [query, setQuery] = useState("");
  const [grade, setGrade] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    let rows = [...mockAssessments];
    if (query.trim()) {
      const q = query.toLowerCase();
      rows = rows.filter(
        (a) =>
          a.id.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.sampleSource.toLowerCase().includes(q),
      );
    }
    if (grade !== "all") {
      rows = rows.filter((a) => a.metrics.grade === grade);
    }
    rows.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortKey === "date")
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
      if (sortKey === "whole")
        return (a.metrics.wholeGrainPct - b.metrics.wholeGrainPct) * dir;
      if (sortKey === "broken")
        return (a.metrics.brokenGrainPct - b.metrics.brokenGrainPct) * dir;
      if (sortKey === "price")
        return (a.price.indicativeMin - b.price.indicativeMin) * dir;
      return a.metrics.grade.localeCompare(b.metrics.grade) * dir;
    });
    return rows;
  }, [query, grade, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const archiveSubtitle = tr(
    `${t.dashboardTable.simulatedArchive} · ${filtered.length} ${t.dashboardTable.records}`,
    `${t.dashboardTable.simulatedArchive} · ${n(filtered.length)} ${t.dashboardTable.records}`,
  );

  return (
    <div className="bg-surface border border-border rounded-xl shadow-soft overflow-hidden">
      <div className="px-5 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            {t.dashboard.recentAssessments}
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">{archiveSubtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder={t.common.search}
            className="h-9 rounded-lg border border-border bg-bg px-3 text-sm w-full sm:w-48"
          />
          <select
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setPage(0);
            }}
            className="h-9 rounded-lg border border-border bg-bg px-3 text-sm"
          >
            <option value="all">{t.dashboardTable.allGrades}</option>
            {(["A", "B", "C", "D"] as QualityGrade[]).map((g) => (
              <option key={g} value={g}>
                {formatGradeShort(g, language)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y border-border bg-bg/80 text-left text-xs text-text-secondary">
              <th className="px-5 py-3 font-medium">{t.dashboardTable.id}</th>
              <th className="px-3 py-3 font-medium">
                <button
                  type="button"
                  className="inline-flex items-center gap-1"
                  onClick={() => toggleSort("date")}
                >
                  {t.dashboardTable.date}{" "}
                  <SortIcon active={sortKey === "date"} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-3 font-medium hidden md:table-cell">
                {t.dashboardTable.location}
              </th>
              <th className="px-3 py-3 font-medium">
                <button
                  type="button"
                  className="inline-flex items-center gap-1"
                  onClick={() => toggleSort("grade")}
                >
                  {t.dashboardTable.grade}{" "}
                  <SortIcon active={sortKey === "grade"} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-3 font-medium text-right">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 ml-auto"
                  onClick={() => toggleSort("whole")}
                >
                  {t.dashboardTable.whole}{" "}
                  <SortIcon active={sortKey === "whole"} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-3 font-medium text-right hidden sm:table-cell">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 ml-auto"
                  onClick={() => toggleSort("broken")}
                >
                  {t.dashboardTable.broken}{" "}
                  <SortIcon active={sortKey === "broken"} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-3 font-medium text-right">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 ml-auto"
                  onClick={() => toggleSort("price")}
                >
                  {t.dashboardTable.price}{" "}
                  <SortIcon active={sortKey === "price"} dir={sortDir} />
                </button>
              </th>
              <th className="px-5 py-3 font-medium text-right">{t.dashboardTable.action}</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((a: Assessment) => (
              <tr
                key={a.id}
                className="border-b border-border last:border-0 hover:bg-accent-light/40 transition-colors"
              >
                <td className="px-5 py-3 font-medium tabular text-forest">
                  {digits(a.id)}
                </td>
                <td className="px-3 py-3 text-text-secondary tabular whitespace-nowrap">
                  {date(a.date)}
                </td>
                <td className="px-3 py-3 hidden md:table-cell">
                  {language === "bn" ? a.locationBn : a.location}
                </td>
                <td className="px-3 py-3">
                  <GradeBadge
                    grade={a.metrics.grade}
                    label={
                      language === "bn"
                        ? a.metrics.gradeLabelBn
                        : a.metrics.gradeLabelEn
                    }
                  />
                </td>
                <td className="px-3 py-3 text-right tabular">
                  {pct(a.metrics.wholeGrainPct, 1)}
                </td>
                <td className="px-3 py-3 text-right tabular hidden sm:table-cell">
                  {pct(a.metrics.brokenGrainPct, 1)}
                </td>
                <td className="px-3 py-3 text-right tabular whitespace-nowrap">
                  {bdt(a.price.indicativeMin)}–{bdt(a.price.indicativeMax)}
                </td>
                <td className="px-5 py-3 text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/assess/results?id=${a.id}`}>
                      {t.common.view}
                    </Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 flex items-center justify-between border-t border-border">
        <Badge variant="demo">{t.common.demoData}</Badge>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            aria-label={t.dashboardTable.prevPage}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <span className="text-xs tabular text-text-secondary">
            {n(page + 1)} / {n(pageCount)}
          </span>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            disabled={page >= pageCount - 1}
            onClick={() => setPage((p) => p + 1)}
            aria-label={t.dashboardTable.nextPage}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}