"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { motionTokens as m } from "@/lib/ds/tokens";

/* --------------------------------------------------------------------------
   Tabs — padrão WAI-ARIA: setas/Home/End movem o foco, indicador animado.
   -------------------------------------------------------------------------- */
export function Tabs({
  tabs,
  label,
  className,
}: {
  tabs: { id: string; label: string; content: ReactNode }[];
  label: string;
  className?: string;
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = tabs.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].id);
    refs.current[next]?.focus();
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-[var(--ss-line)]">
        {tabs.map((t, i) => {
          const sel = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-t-${t.id}`}
              aria-selected={sel}
              aria-controls={`${uid}-p-${t.id}`}
              tabIndex={sel ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "ss-focus relative h-12 shrink-0 px-4 text-ss-small transition-colors",
                sel ? "font-semibold text-[var(--ss-fg)]" : "text-[var(--ss-fg-muted)] hover:text-[var(--ss-fg)]",
              )}
            >
              {t.label}
              {sel ? (
                <motion.span
                  layoutId={`${uid}-ind`}
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-ss-green"
                  transition={m.spring.soft}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      {tabs.map((t) =>
        t.id === active ? (
          <motion.div
            key={t.id}
            role="tabpanel"
            id={`${uid}-p-${t.id}`}
            aria-labelledby={`${uid}-t-${t.id}`}
            tabIndex={0}
            className="ss-focus pt-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: m.duration.base, ease: m.ease.out }}
          >
            {t.content}
          </motion.div>
        ) : null,
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Accordion — botões com aria-expanded; altura animada; um ou vários abertos.
   -------------------------------------------------------------------------- */
export function Accordion({
  items,
  multiple = false,
  defaultOpen = [],
}: {
  items: { id: string; title: string; content: ReactNode }[];
  multiple?: boolean;
  defaultOpen?: string[];
}) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const uid = useId();
  const toggle = (id: string) =>
    setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : multiple ? [...cur, id] : [id]));
  return (
    <div className="border-t border-[var(--ss-line)]">
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        return (
          <div key={it.id} className="border-b border-[var(--ss-line)]">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${it.id}`}
                id={`${uid}-h-${it.id}`}
                onClick={() => toggle(it.id)}
                className="ss-focus group/acc flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-ss-h3 text-[var(--ss-fg)]"
              >
                <span className={cn(isOpen && "font-semibold")}>{it.title}</span>
                <span
                  aria-hidden
                  className={cn(
                    "relative inline-flex size-9 shrink-0 items-center justify-center border border-[var(--ss-line)] transition-colors duration-[var(--duration-ss-base)]",
                    isOpen ? "border-ss-green bg-ss-green text-ss-navy" : "group-hover/acc:border-ss-green",
                  )}
                >
                  <span className="absolute h-0.5 w-3.5 bg-current" />
                  <motion.span
                    className="absolute h-3.5 w-0.5 bg-current"
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={{ duration: m.duration.base, ease: m.ease.out }}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`${uid}-${it.id}`}
                  role="region"
                  aria-labelledby={`${uid}-h-${it.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: m.duration.base, ease: m.ease.out }}
                  className="overflow-hidden"
                >
                  <div className="max-w-ss-prose pb-6 text-ss-body text-[var(--ss-fg-muted)]">{it.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
