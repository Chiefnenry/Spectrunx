"use client";

import { stats } from "@/lib/site";
import { MotionSection, Reveal } from "@/components/motion";

export default function StatsSection() {
  return (
    <MotionSection className="border-b border-line bg-page py-14 sm:py-16 lg:py-20">
      <div className="container-page grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4 lg:gap-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <p className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-fg">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </MotionSection>
  );
}
