"use client";

import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -96 });
    };

    const onNav = (e: Event) => {
      const open = (e as CustomEvent<{ open: boolean }>).detail?.open;
      if (open) lenis.stop();
      else lenis.start();
    };

    document.addEventListener("click", onClick);
    window.addEventListener("spectrunex:nav", onNav);
    document.documentElement.classList.add("lenis");

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("spectrunex:nav", onNav);
      document.documentElement.classList.remove("lenis");
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  // Lenis keeps its own scroll position across App Router navigations
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        requestAnimationFrame(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -96, immediate: true });
          } else {
            const top = el.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo(0, top);
          }
        });
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
