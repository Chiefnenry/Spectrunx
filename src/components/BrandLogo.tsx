"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/components/motion";

/** Exact brand files — never redrawn approximations */
export const brandAssets = {
  mark: "/images/icon-mark.png",
  wordmark: "/images/spectrunex-wordmark.png",
  lockup: "/images/spectrunex-logo.png",
} as const;

/**
 * Exact ribbon segments sliced from icon-mark.png (same pixels, no redraw).
 * Ordered so outer cobalt arms assemble first, then the cyan weave.
 */
const MARK_LAYERS = [
  {
    src: "/images/logo-layers/cobalt-0.png",
    // top cobalt arm — reveal downward
    from: { opacity: 0, clipPath: "inset(0 0 85% 0)" },
    delay: 0,
  },
  {
    src: "/images/logo-layers/cobalt-1.png",
    // bottom cobalt arm — reveal upward
    from: { opacity: 0, clipPath: "inset(85% 0 0 0)" },
    delay: 0.1,
  },
  {
    src: "/images/logo-layers/cyan-0.png",
    // left cyan ribbon — reveal from left
    from: { opacity: 0, clipPath: "inset(0 70% 0 0)" },
    delay: 0.22,
  },
  {
    src: "/images/logo-layers/cyan-1.png",
    // right cyan ribbon — reveal from right
    from: { opacity: 0, clipPath: "inset(0 0 0 70%)" },
    delay: 0.34,
  },
  {
    src: "/images/logo-layers/cobalt-2.png",
    // mid cobalt connector
    from: { opacity: 0, clipPath: "inset(40% 40% 40% 40%)" },
    delay: 0.46,
  },
] as const;

type BrandLogoProps = {
  href?: string;
  onClick?: () => void;
  /** nav: mark + wordmark · mark: icon only · full: vertical lockup */
  variant?: "nav" | "mark" | "full";
  className?: string;
};

export function LogoMark({
  className = "h-8 w-8",
  priority = false,
}: Readonly<{ className?: string; priority?: boolean }>) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <span className={`relative inline-block shrink-0 ${className}`}>
        <Image
          src={brandAssets.mark}
          alt=""
          fill
          className="object-contain"
          sizes="48px"
          quality={95}
          priority={priority}
        />
      </span>
    );
  }

  return (
    <span className={`relative inline-block shrink-0 ${className}`} aria-hidden="true">
      {/* Full mark underneath so any thin gaps never flash empty */}
      <motion.span
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.7, ease: easeOutExpo }}
      >
        <Image
          src={brandAssets.mark}
          alt=""
          fill
          className="object-contain"
          sizes="48px"
          quality={95}
          priority={priority}
        />
      </motion.span>

      {MARK_LAYERS.map((layer) => (
        <motion.span
          key={layer.src}
          className="absolute inset-0"
          initial={layer.from}
          animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
          transition={{
            duration: 0.7,
            delay: layer.delay,
            ease: easeOutExpo,
          }}
        >
          <Image
            src={layer.src}
            alt=""
            fill
            className="object-contain"
            sizes="48px"
            quality={95}
            priority={priority}
          />
        </motion.span>
      ))}
    </span>
  );
}

function LogoInner({
  variant,
  priority,
}: Readonly<{ variant: BrandLogoProps["variant"]; priority?: boolean }>) {
  const reduce = useReducedMotion();

  if (variant === "mark") {
    return <LogoMark className="h-9 w-9" priority={priority} />;
  }

  if (variant === "full") {
    return (
      <motion.span
        className="relative block h-11 w-[11.5rem] sm:h-12 sm:w-[13rem]"
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <Image
          src={brandAssets.lockup}
          alt="Spectrunex"
          fill
          className="object-contain object-left"
          sizes="208px"
          quality={95}
          priority={priority}
        />
      </motion.span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <LogoMark className="h-8 w-8 sm:h-9 sm:w-9" priority={priority} />
      <motion.span
        className="relative h-3.5 w-[6.75rem] sm:h-4 sm:w-[8.25rem]"
        initial={reduce ? false : { opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.55, ease: easeOutExpo }}
      >
        <Image
          src={brandAssets.wordmark}
          alt="Spectrunex"
          fill
          className="object-contain object-left"
          sizes="132px"
          quality={95}
          priority={priority}
        />
      </motion.span>
    </span>
  );
}

export default function BrandLogo({
  href = "/",
  onClick,
  variant = "nav",
  className = "",
}: Readonly<BrandLogoProps>) {
  const inner = <LogoInner variant={variant} priority />;

  if (!href) {
    return <span className={className}>{inner}</span>;
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center ${className}`}
      aria-label="Spectrunex home"
    >
      {inner}
    </Link>
  );
}
