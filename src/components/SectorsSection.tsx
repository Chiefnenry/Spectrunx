"use client";

import { sectors } from "@/lib/site";
import { Reveal } from "@/components/motion";

export default function SectorsSection() {
  return (
    <section className="border-y border-line bg-surface py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-600 dark:text-signal-400">
            Who we serve
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Built for buyers who need authorization, systems, and ready spaces
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-3 lg:grid-cols-6">
          {sectors.map((sector, i) => (
            <Reveal key={sector} delay={i * 0.04} as="li">
              <div className="flex min-h-[7rem] items-end bg-surface p-4 sm:min-h-[7.5rem] sm:p-5">
                <span className="font-display text-sm font-bold leading-snug text-foreground">
                  {sector}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
