import type { Metadata } from "next";
import Hero from "@/components/Hero";
import MarqueeSection from "@/components/MarqueeSection";
import StatsSection from "@/components/StatsSection";
import SectorsSection from "@/components/SectorsSection";
import PillarsSection from "@/components/PillarsSection";
import ProcessSection from "@/components/ProcessSection";
import WorkSection from "@/components/WorkSection";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";
import { ServicesJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Innovate. Protect. Prosper.`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <ServicesJsonLd />
      <Hero />
      <MarqueeSection />
      <StatsSection />
      <SectorsSection />
      <PillarsSection />
      <WorkSection />
      <ProcessSection />
      <ServicesGrid />
      <CTASection />
    </>
  );
}
