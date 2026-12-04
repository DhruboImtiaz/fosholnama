"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ScanLine } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { getAssessmentById, mockAssessments } from "@/data/mock-assessments";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ComparePicker } from "@/components/comparison/compare-picker";
import { CompareVisual } from "@/components/comparison/compare-visual";
import { CompareTable } from "@/components/comparison/compare-table";
import { CompareCharts } from "@/components/comparison/compare-charts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ComparePage() {
  const { language, t, compareIds, setCompareIds } = useI18n();
  const c = t.compare;

  const assessments = useMemo(
    () =>
      compareIds
        .map((id) => getAssessmentById(id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [compareIds],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={c.title}
        description={c.description}
        actions={<Badge variant="demo">{t.common.simulated}</Badge>}
      />

      <ComparePicker
        selectedIds={compareIds}
        onChange={setCompareIds}
        language={language}
      />

      {assessments.length < 2 ? (
        <EmptyState
          icon={ScanLine}
          title={c.selectMore}
          description={c.pickTwo}
          action={
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                setCompareIds(
                  mockAssessments
                    .filter((a) => a.status === "completed")
                    .slice(0, 3)
                    .map((a) => a.id),
                )
              }
            >
              {c.loadDemoSet}
            </Button>
          }
        />
      ) : (
        <Tabs defaultValue="visual">
          <TabsList>
            <TabsTrigger value="visual">{c.visual}</TabsTrigger>
            <TabsTrigger value="table">{c.tabular}</TabsTrigger>
            <TabsTrigger value="charts">{c.analytical}</TabsTrigger>
          </TabsList>
          <TabsContent value="visual">
            <CompareVisual assessments={assessments} language={language} />
          </TabsContent>
          <TabsContent value="table">
            <CompareTable assessments={assessments} language={language} />
          </TabsContent>
          <TabsContent value="charts">
            <CompareCharts assessments={assessments} language={language} />
          </TabsContent>
        </Tabs>
      )}

      <div className="flex gap-2">
        <Button variant="outline" asChild>
          <Link href="/assess">{t.common.newAssessment}</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/history">{t.nav.history}</Link>
        </Button>
      </div>
    </div>
  );
}