"use client";

import { processSteps } from "@/lib/site";
import { MotionSection, Reveal } from "@/components/motion";

export default function ProcessSection() {
  return (
    <MotionSection className="relative overflow-hidden section-y bg-page text-foreground">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 100% 0%, rgba(0,102,214,0.1), transparent 55%), radial-gradient(ellipse 40% 35% at 0% 100%, rgba(24,215,232,0.08), transparent 50%)",
        }}
      />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-600 dark:text-signal-400">
              How we work
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl text-balance">
              A five-step framework that delivers results
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div
              className="mt-7 h-px w-24 bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
              aria-hidden="true"
            />
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 sm:gap-12 md:grid-cols-2 xl:grid-cols-5 xl:gap-6">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.07} as="li">
              <div className="relative border-t border-line pt-8">
                <span className="bg-gradient-to-r from-[#0066D6] to-[#18D7E8] bg-clip-text font-display text-5xl font-extrabold text-transparent">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-fg">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </MotionSection>
  );
}
