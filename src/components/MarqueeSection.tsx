"use client";

import { marqueeItems } from "@/lib/site";

export default function MarqueeSection() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      className="overflow-hidden border-y border-line bg-surface py-5"
      aria-label="Capability keywords"
    >
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display text-sm font-bold uppercase tracking-[0.18em] text-muted-fg"
          >
            {item}
            <span className="ml-10 text-signal-500" aria-hidden="true">
              ◆
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
