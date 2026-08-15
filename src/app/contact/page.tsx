import type { Metadata } from "next";
import { MapPin, Clock } from "lucide-react";
import IntentForm from "@/components/IntentForm";
import OfficeMap from "@/components/OfficeMap";
import PageHero from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a conversation",
  description:
    "Book a free consultation with Spectrunex — compliance, cyber, software & AI, construction, and facilities.",
  alternates: { canonical: "/contact" },
};

const details = [
  {
    icon: MapPin,
    label: "Office",
    value: `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 8:00 AM – 6:00 PM ET",
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ]}
      />

      <PageHero
        eyebrow="Start a conversation"
        title="Talk through the mission with us"
        description="Free 30-minute consultation — compliance path, cyber risk, software build, or facilities need. No obligation."
        image="/images/propose.jpg"
        imageAlt="Team planning a client engagement"
      />

      <section className="section-y bg-surface">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3">
            <IntentForm intent="conversation" />
            <p className="mt-5 text-sm text-muted-fg">
              Looking for a formal bid instead?{" "}
              <a
                href="/propose"
                className="font-semibold text-signal-600 underline decoration-signal-500/30 underline-offset-4 hover:text-signal-500"
              >
                Request a proposal
              </a>
              {" · "}
              Need a gap read first?{" "}
              <a
                href="/readiness"
                className="font-semibold text-signal-600 underline decoration-signal-500/30 underline-offset-4 hover:text-signal-500"
              >
                Get a readiness snapshot
              </a>
            </p>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <div className="border border-line bg-page p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-foreground">
                Reach us directly
              </h2>
              <ul className="mt-6 space-y-5">
                {details.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3">
                    <detail.icon
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-signal-600 dark:text-signal-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-fg">
                        {detail.label}
                      </p>
                      <p className="text-sm text-muted-fg">{detail.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y !pt-0 bg-surface">
        <div className="container-page">
          <OfficeMap />
        </div>
      </section>
    </>
  );
}
