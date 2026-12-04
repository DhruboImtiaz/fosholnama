"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import {
  GitCompare,
  History,
  Share2,
  FileDown,
} from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { getAssessmentById } from "@/data/mock-assessments";
import { PageHeader } from "@/components/shared/page-header";
import { AnnotationViewer } from "@/components/assessment/annotation-viewer";
import { QualitySummary } from "@/components/assessment/quality-summary";
import { PriceEstimatePanel } from "@/components/assessment/price-estimate-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { activeAssessment, language, t, compareIds, setCompareIds, digits, dateTime } =
    useI18n();

  const assessment = useMemo(() => {
    const id = searchParams.get("id");
    if (id) return getAssessmentById(id) ?? activeAssessment;
    return activeAssessment;
  }, [searchParams, activeAssessment]);

  const addToCompare = () => {
    const ids = [...compareIds];
    if (!ids.includes(assessment.id)) ids.push(assessment.id);
    const next = ids.slice(-3);
    setCompareIds(
      next.length >= 2
        ? next
        : [...new Set([assessment.id, activeAssessment.id])].slice(0, 3),
    );
    router.push("/compare");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t.assess.results}
        description={`${language === "bn" ? assessment.locationBn : assessment.location} · ${dateTime(assessment.date)}`}
        actions={
          <>
            <Badge variant="demo">{t.common.demoData}</Badge>
            <Button type="button" variant="outline" size="sm" asChild>
              <Link href="/history">
                <History className="size-4" />
                {t.nav.history}
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addToCompare}
            >
              <GitCompare className="size-4" />
              {t.common.compare}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled>
              <Share2 className="size-4" />
              {t.common.share}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled>
              <FileDown className="size-4" />
              {t.common.export}
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle className="font-mono text-base">{digits(assessment.id)}</CardTitle>
          <p className={`text-sm text-text-secondary ${language === "bn" ? "font-bn" : ""}`}>
            {language === "bn" ? assessment.sampleSourceBn : assessment.sampleSource}
          </p>
        </CardHeader>
        <CardContent>
          <AnnotationViewer assessment={assessment} language={language} />
        </CardContent>
      </Card>

      <QualitySummary assessment={assessment} language={language} />

      <PriceEstimatePanel assessment={assessment} language={language} />

      <Card className="border-gold/30 bg-gold/5">
        <CardContent className="pt-5">
          <p className={`text-sm text-text-secondary ${language === "bn" ? "font-bn" : ""}`}>
            {language === "bn" ? assessment.notesBn : assessment.notesEn}
          </p>
        </CardContent>
      </Card>

      <Button asChild>
        <Link href="/assess">{t.assess.runAnother}</Link>
      </Button>
    </div>
  );
}

export default function ResultsPage() {
  const { t } = useI18n();
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-secondary">{t.assess.loadingReport}</p>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}