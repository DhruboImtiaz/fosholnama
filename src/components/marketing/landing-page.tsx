"use client";

import { MarketingHeader } from "@/components/marketing/marketing-header";
import { HeroSection } from "@/components/marketing/hero-section";
import { HeroPreview } from "@/components/marketing/hero-preview";
import { ProblemSection } from "@/components/marketing/problem-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { TechnologySection } from "@/components/marketing/technology-section";
import { CustomersSection } from "@/components/marketing/customers-section";
import { SdgSection } from "@/components/marketing/sdg-section";
import { BusinessModelSection } from "@/components/marketing/business-model-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";

export function LandingPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <MarketingHeader />
      <main className="flex-1">
        <HeroSection />
        <HeroPreview />
        <ProblemSection />
        <HowItWorksSection />
        <TechnologySection />
        <CustomersSection />
        <SdgSection />
        <BusinessModelSection />
      </main>
      <MarketingFooter />
    </div>
  );
}
