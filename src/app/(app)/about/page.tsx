"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Database,
  Leaf,
  Scale,
  Shield,
  Target,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/shared/logo";
import { useI18n } from "@/hooks/use-i18n";

export default function AboutPage() {
  const { bn, t } = useI18n();
  const a = t.about;

  return (
    <div className={bn ? "font-bn" : undefined}>
      <PageHeader
        title={t.nav.about}
        description={bn ? t.taglineBn : t.tagline}
        actions={
          <Button variant="secondary" size="sm" asChild>
            <Link href="/dashboard">{t.nav.exploreDemo}</Link>
          </Button>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-surface p-8 mb-8 shadow-soft"
      >
        <Logo href="/" />
        <p className="mt-6 text-lg text-text max-w-2xl leading-relaxed">{a.intro}</p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3 mb-10">
        <InfoBlock icon={Scale} title={a.methodologyTitle} body={a.methodologyBody} />
        <InfoBlock icon={Database} title={a.dataHonestyTitle} body={a.dataHonestyBody} />
        <InfoBlock icon={Leaf} title={a.sdgTitle} body={a.sdgBody} />
      </div>

      <Card className="mb-8 border-gold/30 bg-gold/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="size-4" />
            Aethermind
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-text-secondary space-y-3 max-w-3xl">
          <p>{a.aethermindBody1}</p>
          <p>{a.aethermindBody2}</p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/assess">
            <Target className="size-4" />
            {t.common.newAssessment}
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/pricing">{t.nav.pricing}</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/hardware">{t.nav.hardware}</Link>
        </Button>
      </div>
    </div>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Scale;
  title: string;
  body: string;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <div className="size-8 rounded-lg bg-accent-light text-forest flex items-center justify-center">
            <Icon className="size-4" />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-secondary leading-relaxed">{body}</p>
      </CardContent>
    </Card>
  );
}