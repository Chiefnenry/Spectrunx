"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Optional photo — when omitted, brand gradient fills the hero */
  image?: string;
  imageAlt?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
}: Readonly<PageHeroProps>) {
  return (
    <section className="relative min-h-[42vh] overflow-hidden bg-ink text-white sm:min-h-[48vh]">
      {image ? (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55" />
      {/* Cobalt → cyan brand field */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 85% 20%, rgba(0,102,214,0.45), transparent 55%), radial-gradient(ellipse 50% 45% at 10% 80%, rgba(24,215,232,0.22), transparent 50%), linear-gradient(115deg, transparent 40%, rgba(0,102,214,0.12) 100%)",
        }}
      />
      {!image && (
        <div
          className="absolute inset-0 opacity-80"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 50% at 60% 40%, rgba(24,215,232,0.18), transparent 55%)",
          }}
        />
      )}

      <div className="container-page relative flex min-h-[42vh] flex-col justify-end pb-12 pt-28 sm:min-h-[48vh] sm:pb-16 lg:pt-36">
        <Reveal>
          <p className="font-display text-sm font-bold uppercase tracking-brand text-cyan">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl text-balance">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist-200 sm:text-lg">
            {description}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div
            className="mt-8 h-1 w-28 rounded-full bg-gradient-to-r from-[#0066D6] to-[#18D7E8]"
            aria-hidden="true"
          />
        </Reveal>
      </div>
    </section>
  );
}
