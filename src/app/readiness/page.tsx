import type { Metadata } from "next";
import IntentForm from "@/components/IntentForm";
import IntentPreamble from "@/components/IntentPreamble";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Readiness snapshot",
  description:
    "Request a Spectrunex readiness snapshot for FedRAMP, CMMC, DoD DISA, or enterprise control frameworks.",
  alternates: { canonical: "/readiness" },
};

const steps = [
  {
    title: "Tell us where you stand",
    body: "Framework, recent audits, known gaps, and what authorization or assessment you're aiming for.",
  },
  {
    title: "We map the gaps",
    body: "A short readiness read against the controls that matter for your path — not a 200-page binder.",
  },
  {
    title: "Prioritized next moves",
    body: "You get a focused list of blockers, quick wins, and what to tackle before a formal engagement.",
  },
];

const outcomes = [
  "Snapshot of readiness vs your target framework",
  "Prioritized gap list you can act on immediately",
  "Clarity on whether to remediate, assess, or authorize next",
  "Option to convert into a full engagement when you're ready",
];

export default function ReadinessPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Readiness snapshot", url: `${siteConfig.url}/readiness` },
        ]}
      />

      <PageHero
        eyebrow="Get a readiness snapshot"
        title="See the gaps before the audit does."
        description="A focused intake for FedRAMP®, CMMC, DoD DISA, or enterprise controls — designed to surface blockers fast, without a full proposal cycle."
        image="/images/readiness.jpg"
        imageAlt="Security operations and compliance readiness"
      />

      <section className="section-y bg-surface">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <IntentPreamble
            steps={steps}
            outcomes={outcomes}
            alternate={{
              href: "/contact",
              label: "Start a conversation",
              note: "Want to talk it through live first?",
            }}
          />
          <div>
            <h2 className="mb-6 font-display text-lg font-bold text-foreground">
              Snapshot request
            </h2>
            <IntentForm intent="readiness" />
          </div>
        </div>
      </section>
    </>
  );
}
