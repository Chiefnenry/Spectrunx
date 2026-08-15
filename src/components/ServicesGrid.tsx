"use client";

import type { ComponentType } from "react";
import { pillars, services } from "@/lib/site";
import {
  Shield,
  Lock,
  FileCheck2,
  Search,
  Bug,
  MonitorSmartphone,
  Code2,
  Cable,
  Cloud,
  Smartphone,
  Bot,
  Users,
  GraduationCap,
  HardHat,
  Building2,
  Sparkles,
  Home,
} from "lucide-react";
import { MotionSection, Reveal } from "@/components/motion";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  fedramp: Shield,
  "disa-pa": Lock,
  cmmc: FileCheck2,
  assessments: Search,
  pentest: Bug,
  "managed-security": MonitorSmartphone,
  "secure-dev": Code2,
  "systems-integration": Cable,
  "cloud-platforms": Cloud,
  "mobile-apps": Smartphone,
  "ai-automation": Bot,
  staffing: Users,
  training: GraduationCap,
  "general-contracting": HardHat,
  infrastructure: Building2,
  "facilities-cleaning": Sparkles,
  "real-estate-support": Home,
};

export default function ServicesGrid({ withDetails = false }: { withDetails?: boolean }) {
  return (
    <MotionSection className="relative overflow-hidden section-y bg-surface">
      {/* Brand gradient wash in open field */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 100% 8%, rgba(0,102,214,0.14), transparent 55%), radial-gradient(ellipse 45% 35% at 0% 55%, rgba(24,215,232,0.1), transparent 50%), radial-gradient(ellipse 40% 30% at 80% 90%, rgba(0,102,214,0.08), transparent 50%)",
        }}
      />

      <div className="container-page relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-600 dark:text-signal-400">
              Full-spectrum capabilities
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Secure, certify, build, and operate — across digital and physical
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-muted-fg sm:text-lg">
              Compliance and cyber, software and AI, construction and
              facilities — one US M/WBE partner for governments and enterprises.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div
              className="mt-8 h-px w-24 bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
              aria-hidden="true"
            />
          </Reveal>
        </div>

        {pillars.map((pillar, pillarIndex) => {
          const pillarServices = services.filter((s) => s.pillarId === pillar.id);
          return (
            <div
              key={pillar.id}
              id={pillar.id}
              className="relative mt-14 scroll-mt-28 sm:mt-20"
            >
              {/* Soft cobalt→cyan field beside each practice header */}
              <div
                className="pointer-events-none absolute -inset-x-4 -top-6 bottom-auto h-40 rounded-3xl opacity-60 sm:-inset-x-8"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    pillarIndex % 2 === 0
                      ? "radial-gradient(ellipse 70% 80% at 0% 50%, rgba(0,102,214,0.12), transparent 60%)"
                      : "radial-gradient(ellipse 70% 80% at 100% 50%, rgba(24,215,232,0.12), transparent 60%)",
                }}
              />

              <Reveal>
                <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-signal-600 dark:text-signal-400">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <div
                    className="h-1 w-full max-w-[12rem] rounded-full bg-gradient-to-r from-[#0066D6] via-[#0A9FD9] to-[#18D7E8] sm:mb-1.5"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>

              <div className="relative mt-8 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
                {pillarServices.map((service, i) => {
                  const Icon = iconMap[service.id] ?? Shield;
                  return (
                    <Reveal key={service.id} delay={i * 0.05}>
                      <article
                        id={service.id}
                        className="scroll-mt-28 border-t border-line pt-6"
                      >
                        <span className="inline-flex rounded-full bg-gradient-to-br from-[#0066D6]/15 to-[#18D7E8]/20 p-2 dark:from-[#0066D6]/25 dark:to-[#18D7E8]/15">
                          <Icon
                            className="h-5 w-5 text-signal-600 dark:text-cyan"
                            aria-hidden="true"
                          />
                        </span>
                        <h4 className="mt-5 font-display text-lg font-bold text-foreground">
                          {service.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-muted-fg">
                          {service.summary}
                        </p>
                        {withDetails && (
                          <ul className="mt-5 space-y-2">
                            {service.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2 text-xs leading-relaxed text-muted-fg"
                              >
                                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-gradient-to-r from-[#0066D6] to-[#18D7E8]" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </MotionSection>
  );
}
