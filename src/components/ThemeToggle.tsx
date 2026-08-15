"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { easeOutExpo } from "@/components/motion";
import { useTheme, type Theme } from "@/components/ThemeProvider";

const OPTIONS: {
  value: Theme;
  label: string;
  description: string;
  Icon: typeof Monitor;
}[] = [
  {
    value: "system",
    label: "System",
    description: "Match your device",
    Icon: Monitor,
  },
  {
    value: "light",
    label: "Light",
    description: "Bright background",
    Icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Low-light interface",
    Icon: Moon,
  },
];

export default function ThemeToggle() {
  const { theme, setTheme, ready } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = OPTIONS.find((o) => o.value === theme) ?? OPTIONS[0];
  const CurrentIcon = current.Icon;

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) return;

    const update = () => {
      const rect = buttonRef.current!.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menu =
    open && mounted
      ? createPortal(
          <AnimatePresence>
            <motion.div
              ref={menuRef}
              id={listId}
              role="listbox"
              aria-label="Theme"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.2, ease: easeOutExpo }}
              style={{ top: coords.top, right: coords.right }}
              className="fixed z-[120] min-w-[12.5rem] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow)]"
            >
              {OPTIONS.map(({ value, label, description, Icon }) => {
                const selected = theme === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setTheme(value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition ${
                      selected
                        ? "bg-[var(--hover)] text-[var(--text)]"
                        : "text-[var(--text)] hover:bg-[var(--hover)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-medium leading-tight">
                        {label}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-tight text-[var(--muted)]">
                        {description}
                      </span>
                    </span>
                    {selected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-signal-500"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Theme: ${current.label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        title="Theme"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-[var(--text)] transition hover:bg-[var(--hover)] sm:gap-2 sm:px-3"
      >
        <span className={ready ? "opacity-100" : "opacity-0"}>
          <CurrentIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span
          className={`hidden text-[12px] font-medium sm:inline ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          {current.label}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-50 transition ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {menu}
    </>
  );
}
