"use client";

import { PageHeader } from "@/components/shared/page-header";
import { AssessWizard } from "@/components/assessment/assess-wizard";
import { useI18n } from "@/hooks/use-i18n";

export default function AssessPage() {
  const { t } = useI18n();
  return (
    <div>
      <PageHeader title={t.assess.title} description={t.assess.description} />
      <AssessWizard />
    </div>
  );
}