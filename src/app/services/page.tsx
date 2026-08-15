import type { Metadata } from "next";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd, ServicesJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "FedRAMP, CMMC, DoD DISA, cybersecurity, custom software, AI automation, cloud, construction, facilities cleaning, staffing, and training.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ]}
      />

      <PageHero
        eyebrow="Services"
        title="Secure. Build. Automate. Maintain."
        description="End-to-end capabilities across compliance, cyber, software & AI, and construction & facilities — for US federal, defense, and enterprise buyers."
      />

      <ServicesGrid withDetails />
      <CTASection />
    </>
  );
}
