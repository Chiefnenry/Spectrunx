"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pillars } from "@/lib/site";
import { MotionSection, Reveal } from "@/components/motion";

export default function PillarsSection() {
  return (
    <MotionSection className="relative overflow-hidden section-y bg-page">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 0% 20%, rgba(0,102,214,0.1), transparent 55%), radial-gradient(ellipse 45% 35% at 100% 80%, rgba(24,215,232,0.08), transparent 50%)",
        }}
      />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-600 dark:text-signal-400">
              Fast clarity. Real results.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Four practices. One accountable partner.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-muted-fg sm:text-lg">
              Authorize and defend, engineer and automate, build and maintain —
              digital and physical delivery under US federal-ready discipline.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div
              className="mt-7 h-px w-24 bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
              aria-hidden="true"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[var(--border)] sm:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.08}>
              <div
                id={pillar.id}
                className="flex h-full flex-col bg-surface p-7 sm:p-8 lg:p-10"
              >
                <span className="font-display text-xs font-bold tracking-[0.2em] text-signal-600 dark:text-signal-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted-fg">
                  {pillar.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-fg">
                  {pillar.description}
                </p>
                <ul className="mt-8 space-y-3 border-t border-line pt-8">
                  {pillar.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm text-muted-fg"
                    >
                      <span
                        className="mt-2 h-px w-4 flex-shrink-0 bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${pillar.id}`}
                  className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition hover:gap-3 hover:text-signal-600"
                >
                  See related capabilities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
