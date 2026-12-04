"use client";

import { PageHeader } from "@/components/shared/page-header";
import { AnalyzingView } from "@/components/assessment/analyzing-view";
import { useI18n } from "@/hooks/use-i18n";

export default function AnalyzingPage() {
  const { t } = useI18n();
  return (
    <div>
      <PageHeader
        title={t.assess.analyzing}
        description={t.assess.analyzingDescription}
      />
      <AnalyzingView />
    </div>
  );
}