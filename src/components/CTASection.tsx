"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic, MotionSection, Reveal } from "@/components/motion";

export default function CTASection() {
  return (
    <MotionSection className="relative overflow-hidden bg-ink">
      <div
        className="absolute inset-0 bg-hero-mesh opacity-70"
        aria-hidden="true"
      />
      <div className="container-page relative section-y">
        <div className="max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
              Ready to move faster with less risk?
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-base leading-relaxed text-mist-300 sm:text-lg">
              Let&apos;s discuss how Spectrunex can accelerate compliance,
              strengthen security, ship software, or keep facilities ready —
              whichever mission you&apos;re on.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 bg-signal-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-signal-600 sm:px-7 sm:py-4"
                >
                  Start a conversation
                  <ArrowUpRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
              <Link
                href="/propose"
                className="text-sm font-semibold text-white/80 underline decoration-white/25 underline-offset-8 transition hover:decoration-signal-400"
              >
                Request a proposal
              </Link>
              <Link
                href="/readiness"
                className="text-sm font-semibold text-white/80 underline decoration-white/25 underline-offset-8 transition hover:decoration-signal-400"
              >
                Get a readiness snapshot
              </Link>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.14em] text-white/40">
              Conversation · Proposal · Readiness — pick the path that fits
            </p>
          </Reveal>
        </div>
      </div>
    </MotionSection>
  );
}
