import type { Metadata } from "next";
import IntentForm from "@/components/IntentForm";
import IntentPreamble from "@/components/IntentPreamble";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a proposal",
  description:
    "Submit a proposal brief for Spectrunex compliance, cyber, software & AI, construction, or facilities work.",
  alternates: { canonical: "/propose" },
};

const steps = [
  {
    title: "Share the brief",
    body: "Tell us the practice area, scope, location or environment, and any hard dates or constraints.",
  },
  {
    title: "We qualify fit",
    body: "A practice lead reviews delivery capacity, risk, and whether Spectrunex is the right accountable partner.",
  },
  {
    title: "Proposal or clarifying call",
    body: "You receive a scoped proposal — or a short call if we need one more detail before pricing cleanly.",
  },
];

const outcomes = [
  "Clear statement of work aligned to your mission",
  "Milestones, owners, and acceptance criteria",
  "Pricing structure suited to federal or commercial buyers",
  "Next-step path without a long sales theater",
];

export default function ProposePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Request a proposal", url: `${siteConfig.url}/propose` },
        ]}
      />

      <PageHero
        eyebrow="Request a proposal"
        title="Bring us a scope. We'll bring a plan."
        description="Best for construction & facilities, software builds, or defined compliance engagements where you need a written proposal — not just a chat."
        image="/images/hero-facilities.jpg"
        imageAlt="Construction and facilities project site"
      />

      <section className="section-y bg-surface">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <IntentPreamble
            steps={steps}
            outcomes={outcomes}
            alternate={{
              href: "/contact",
              label: "Start a conversation",
              note: "Not ready to bid yet?",
            }}
          />
          <div>
            <h2 className="mb-6 font-display text-lg font-bold text-foreground">
              Proposal brief
            </h2>
            <IntentForm intent="propose" />
          </div>
        </div>
      </section>
    </>
  );
}
