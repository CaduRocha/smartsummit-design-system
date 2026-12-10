"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { motionTokens as m } from "@/lib/ds/tokens";
import { BrandLogo } from "./BrandLogo";
import { ButtonLink } from "./Button";

export type NavItem = { label: string; href: string };

/**
 * Navigation — cabeçalho do site. Logo oficial conforme o fundo, links com
 * indicador verde no item ativo, CTA e menu mobile acessível (Esc fecha).
 */
export function Navigation({
  items,
  active,
  tone = "light",
  cta,
  className,
  label = "Principal",
}: {
  label?: string;
  items: NavItem[];
  active?: string;
  tone?: "light" | "dark";
  cta?: NavItem;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        tone === "dark" ? "ss-surface-dark" : "ss-surface-light border-b border-[var(--ss-line)]",
        "relative @container",
        className,
      )}
    >
      <div className="flex h-18 items-center justify-between gap-6 px-5 @3xl:px-8">
        <a href="#" className="ss-focus shrink-0" aria-label="Smart Summit 2027 — início">
          <BrandLogo variant="vertical" surface={tone} width={176} />
        </a>
        <nav aria-label={label} className="hidden @3xl:block">
          <ul className="flex items-center gap-1">
            {items.map((it) => {
              const isActive = it.label === active;
              return (
                <li key={it.label}>
                  <a
                    href={it.href}
                    aria-current={isActive ? "page" : undefined}
                    className="ss-focus group/nl relative inline-flex h-11 items-center whitespace-nowrap px-2.5 text-[0.8125rem] text-[var(--ss-fg)]"
                  >
                    {it.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-2.5 bottom-1.5 h-0.5 origin-left bg-ss-green transition-transform duration-[var(--duration-ss-base)] ease-[var(--ease-ss-out)]",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover/nl:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {cta ? (
            <span className="hidden @md:block">
              <ButtonLink href={cta.href} size="sm" variant="primary">
                {cta.label}
              </ButtonLink>
            </span>
          ) : null}
          <button
            type="button"
            className="ss-focus inline-flex size-11 items-center justify-center text-[var(--ss-fg)] @3xl:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
              <path d={open ? "M6 6l12 12" : "M4 7h16"} stroke="currentColor" strokeWidth="2" />
              <path d={open ? "M6 18L18 6" : "M4 17h16"} stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            id={menuId}
            aria-label={`${label} (mobile)`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: m.duration.base, ease: m.ease.out }}
            className="overflow-hidden border-t border-[var(--ss-line)] @3xl:hidden"
          >
            <ul className="flex flex-col p-3">
              {items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    aria-current={it.label === active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "ss-focus flex h-12 items-center justify-between px-3 text-ss-small",
                      it.label === active && "font-semibold",
                    )}
                  >
                    {it.label}
                    {it.label === active ? <span aria-hidden className="h-0.5 w-6 bg-ss-green" /> : null}
                  </a>
                </li>
              ))}
              {cta ? (
                <li className="p-3">
                  <ButtonLink href={cta.href} variant="primary" className="w-full">
                    {cta.label}
                  </ButtonLink>
                </li>
              ) : null}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
