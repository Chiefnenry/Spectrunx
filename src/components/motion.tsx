"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function useMotionReady() {
  const reduce = useReducedMotion();
  return { reduce, ready: true, canAnimate: !reduce };
}

export function MotionSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <section className={className}>{children}</section>;
}

/** Soft scroll reveal — content stays visible; no remount / no white wipe */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "h2" | "h3" | "li" | "span" | "article";
}) {
  const reduce = useReducedMotion();

  const Comp =
    as === "p"
      ? motion.p
      : as === "h2"
        ? motion.h2
        : as === "h3"
          ? motion.h3
          : as === "li"
            ? motion.li
            : as === "span"
              ? motion.span
              : as === "article"
                ? motion.article
                : motion.div;

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0.4, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px", amount: 0.15 }}
      transition={{ duration: 0.7, ease: easeOutExpo, delay }}
    >
      {children}
    </Comp>
  );
}

export const MotionItem = Reveal;

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function onMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  }

  function onLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  }

  return (
    <div
      ref={ref}
      className={`inline-flex transition-transform duration-300 ease-out will-change-transform ${className ?? ""}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}

export { motion };
