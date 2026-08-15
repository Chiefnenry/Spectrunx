"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Magnetic,
  easeOutExpo,
  useMotionReady,
} from "@/components/motion";
import { practices } from "@/lib/site";

function Line({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  const { canAnimate } = useMotionReady();

  return (
    <motion.span
      className={`block ${className ?? ""}`}
      initial={canAnimate ? { y: 20, opacity: 0 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeOutExpo, delay }}
    >
      {children}
    </motion.span>
  );
}

export default function Hero() {
  const { canAnimate } = useMotionReady();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const practice = practices[active];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    if (!canAnimate) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % practices.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [canAnimate, active]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-white"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={practice.image}
            className="absolute inset-[-8%] bg-cover bg-center"
            style={{
              backgroundImage: `url('${practice.image}')`,
              y: canAnimate ? imageY : 0,
              scale: canAnimate ? imageScale : 1,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: easeOutExpo }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" />
        <div className="absolute inset-0 bg-hero-mesh opacity-55" />
        <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />
      </div>

      <motion.div
        style={{ opacity: canAnimate ? contentOpacity : 1 }}
        className="container-page relative flex min-h-[100svh] flex-col justify-center pb-20 pt-24 sm:pb-24 sm:pt-28"
      >
        <div
          className="mb-5 flex flex-wrap gap-2 sm:mb-6"
          role="tablist"
          aria-label="Practice areas"
        >
          {practices.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(index)}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:px-3.5 sm:text-[11px] ${
                  selected
                    ? "border-cyan bg-signal-500 text-white"
                    : "border-white/20 bg-white/5 text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={practice.id}
            className="max-w-4xl"
            initial={canAnimate ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={canAnimate ? { opacity: 0, y: -10 } : undefined}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            <p className="font-display text-xs font-bold uppercase tracking-brand text-cyan sm:text-sm">
              {practice.eyebrow}
            </p>

            <h1 className="mt-3 font-display text-[clamp(1.65rem,min(5vw,7.2vh),4.1rem)] font-extrabold leading-[1.06] tracking-tight sm:mt-4">
              {practice.lines.map((line, i) => (
                <Line
                  key={`${practice.id}-${line}`}
                  delay={0.06 + i * 0.06}
                  className={
                    i === practice.accentLine
                      ? "bg-gradient-to-r from-[#0066D6] to-[#18D7E8] bg-clip-text text-transparent"
                      : undefined
                  }
                >
                  {line}
                </Line>
              ))}
            </h1>

            {/* CTAs directly under headline so they stay above the fold */}
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-7">
              <Magnetic>
                <Link
                  href={practice.cta.href}
                  className="group inline-flex items-center gap-3 bg-signal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-signal-600 sm:px-6 sm:py-3.5"
                >
                  {practice.cta.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
              <Link
                href={practice.secondary.href}
                className="text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-8 transition hover:decoration-cyan"
              >
                {practice.secondary.label}
              </Link>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mist-200 line-clamp-3 sm:mt-6 sm:text-base lg:line-clamp-none lg:text-lg">
              {practice.summary}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0">
          <div className="container-page flex items-end justify-between gap-4 border-t border-white/15 py-4 text-[10px] uppercase tracking-[0.18em] text-white/45 sm:py-5 sm:text-xs">
            <span className="max-w-[70%]">
              Minority- & women-owned · Compliance · Cyber · Software · Facilities
            </span>
            <a
              href="#work"
              className="inline-flex shrink-0 items-center gap-2 text-white/55 transition hover:text-white"
            >
              Scroll
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
