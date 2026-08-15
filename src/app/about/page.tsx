import CTASection from "@/components/CTASection";
import AboutContent from "@/components/AboutContent";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "About",
  description:
    "Spectrunex is a minority- and women-owned US enterprise delivering compliance, cybersecurity, software & AI, construction, infrastructure, and facilities services.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "About", url: `${siteConfig.url}/about` },
        ]}
      />

      <PageHero
        eyebrow="About Spectrunex"
        title="One partner across compliance, cyber, software, and facilities"
        description="Technology, cybersecurity, construction, infrastructure, and facilities services for governments and enterprises — with federal readiness and a client-first practice."
        image="/images/about.jpg"
        imageAlt="Modern workspace representing Spectrunex operations"
      />

      <AboutContent />
      <CTASection />
    </>
  );
}
