"use client";

import Image from "next/image";
import {
  aboutIntro,
  goals,
  mission,
  siteConfig,
  vision,
} from "@/lib/site";
import { Reveal, MotionSection } from "@/components/motion";

export default function AboutContent() {
  return (
    <>
      <MotionSection className="section-y bg-page">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Who we are
            </h2>
            {aboutIntro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-muted-fg">
                {paragraph}
              </p>
            ))}
            <p className="mt-5 text-sm font-medium text-signal-600 dark:text-signal-400">
              {siteConfig.ownership}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative aspect-[4/3] overflow-hidden bg-surface">
              <Image
                src="/images/about-team.jpg"
                alt="Spectrunex team collaborating"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
            </div>
          </Reveal>
        </div>
      </MotionSection>

      <MotionSection className="section-y bg-surface">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden bg-page">
              <Image
                src="/images/hero-digital.jpg"
                alt="Software and systems engineering"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Mission
            </h2>
            <p className="mt-5 leading-relaxed text-muted-fg">{mission}</p>
            <h2 className="mt-10 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Vision
            </h2>
            <p className="mt-5 leading-relaxed text-muted-fg">{vision}</p>
          </Reveal>
        </div>
      </MotionSection>

      <MotionSection className="section-y bg-page">
        <div className="container-page">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Our goals
            </h2>
            <p className="mt-4 max-w-2xl text-muted-fg">
              Through these goals, we aim to create a lasting legacy of
              excellence, integrity, and positive impact for our clients and the
              communities we serve.
            </p>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal, i) => (
              <Reveal key={goal.title} delay={i * 0.05} as="li">
                <div className="border-t border-line pt-6">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-signal-600 dark:text-signal-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-foreground">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                    {goal.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </MotionSection>

      <MotionSection className="relative overflow-hidden section-y bg-ink text-white">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
          quality={80}
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />
        <div className="container-page relative max-w-3xl">
          <Reveal>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Here for you 24/7
            </h2>
            <p className="mt-5 leading-relaxed text-mist-200">
              Your needs don&apos;t stop after business hours — and neither do
              we. Spectrunex provides around-the-clock support and guidance so
              operations stay smooth and secure when it matters most.
            </p>
          </Reveal>
        </div>
      </MotionSection>
    </>
  );
}
