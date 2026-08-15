"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredWork } from "@/lib/site";
import { Reveal } from "@/components/motion";

export default function WorkSection() {
  return (
    <section id="work" className="relative overflow-hidden section-y scroll-mt-24 bg-surface">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 100% 10%, rgba(0,102,214,0.1), transparent 55%), radial-gradient(ellipse 40% 35% at 0% 90%, rgba(24,215,232,0.08), transparent 50%)",
        }}
      />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-600 dark:text-signal-400">
                What you actually get
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Outcomes that matter to your organization
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 text-base leading-relaxed text-muted-fg sm:text-lg">
                Less audit churn. Stronger defenses. Software that ships.
                Facilities that stay ready. Teams that can scale.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/readiness"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-signal-500 decoration-2 underline-offset-8 transition hover:text-signal-600"
            >
              Get a readiness snapshot
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 divide-y divide-[var(--border)] border-y border-line sm:mt-16">
          {featuredWork.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} as="article">
              <div className="group grid grid-cols-1 gap-5 py-8 transition sm:gap-6 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
                <div className="lg:col-span-2">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-signal-600 dark:text-signal-400">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-fg">
                    {item.sector}
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-xl font-bold text-foreground transition group-hover:text-signal-600 sm:text-2xl lg:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-muted-fg sm:text-base">
                    {item.outcome}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-xs uppercase tracking-[0.14em] text-muted-fg"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
