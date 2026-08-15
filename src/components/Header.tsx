"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/components/motion";
import BrandLogo from "@/components/BrandLogo";
import ThemeToggle from "@/components/ThemeToggle";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/about", label: "About", index: "01" },
  { href: "/services", label: "Services", index: "02" },
  { href: "/contact", label: "Contact", index: "03" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("nav-open");
    window.dispatchEvent(
      new CustomEvent("spectrunex:nav", { detail: { open: true } })
    );
    return () => {
      document.body.style.overflow = prev;
      document.documentElement.classList.remove("nav-open");
      window.dispatchEvent(
        new CustomEvent("spectrunex:nav", { detail: { open: false } })
      );
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
        <div
          className={`pointer-events-auto mx-auto flex w-full max-w-8xl items-center justify-between gap-2 rounded-full border px-3 py-2.5 transition-shadow duration-500 sm:gap-4 sm:px-5 sm:py-3 ${
            scrolled || open ? "shadow-[var(--shadow)]" : ""
          }`}
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--border)",
            color: "var(--nav-text)",
            boxShadow: scrolled || open ? "var(--shadow)" : undefined,
          }}
        >
          <BrandLogo onClick={() => setOpen(false)} />

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative rounded-full px-4 py-2 text-[13px] font-medium transition"
                  style={{
                    color: active ? "var(--nav-text)" : "var(--nav-muted)",
                  }}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-signal-500"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />

            <Link
              href="/contact"
              className="hidden items-center rounded-full bg-signal-500 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-signal-600 lg:inline-flex"
            >
              Start a conversation
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[var(--hover)] lg:hidden"
              style={{ color: "var(--nav-text)" }}
            >
              <span className="relative flex h-3.5 w-5 flex-col justify-center gap-[5px]">
                <motion.span
                  className="block h-[1.5px] w-full origin-center"
                  style={{ backgroundColor: "var(--nav-text)" }}
                  animate={open ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                />
                <motion.span
                  className="block h-[1.5px] w-full origin-center"
                  style={{ backgroundColor: "var(--nav-text)" }}
                  animate={open ? { rotate: -45, y: -3.25 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[55] flex flex-col bg-page text-foreground lg:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-40"
              aria-hidden="true"
            />

            <div className="container-page relative flex flex-1 flex-col justify-center pb-16 pt-28">
              <nav aria-label="Mobile">
                <ul className="space-y-1 sm:space-y-2">
                  {navLinks.map((link, i) => {
                    const active = pathname === link.href;
                    return (
                      <li key={link.href}>
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: 36 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.7,
                            ease: easeOutExpo,
                            delay: 0.08 + i * 0.07,
                          }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="group flex items-baseline gap-5 border-b border-line py-5 sm:gap-8 sm:py-6"
                          >
                            <span className="font-display text-xs font-bold tracking-[0.2em] text-signal-500">
                              {link.index}
                            </span>
                            <span
                              className={`font-display text-[clamp(2.2rem,9vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight transition ${
                                active
                                  ? "text-signal-500"
                                  : "text-foreground group-hover:text-signal-500"
                              }`}
                            >
                              {link.label}
                            </span>
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                className="mt-12 flex flex-col gap-4 sm:mt-16"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.35 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-fg">
                  Get started
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center bg-signal-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-signal-600 sm:w-fit"
                >
                  Start a conversation
                </Link>
                <Link
                  href="/propose"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center border border-line px-7 py-4 text-sm font-semibold text-foreground transition hover:border-signal-500 hover:text-signal-600 sm:w-fit"
                >
                  Request a proposal
                </Link>
                <Link
                  href="/readiness"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center border border-line px-7 py-4 text-sm font-semibold text-foreground transition hover:border-signal-500 hover:text-signal-600 sm:w-fit"
                >
                  Get a readiness snapshot
                </Link>

                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-fg opacity-50">
                  {siteConfig.address.city}, {siteConfig.address.region} · United
                  States
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
