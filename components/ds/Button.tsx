"use client";

import { useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { Seta } from "./brand/Seta";
import { useMagnetic } from "./motion/hooks";

export type ButtonVariant = "primary" | "solid" | "inverse" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "ss-focus group/btn relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-ss-none font-semibold " +
  "transition-[background-color,color,border-color,transform] duration-[var(--duration-ss-base)] ease-[var(--ease-ss-out)] " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  // Verde = destaque: CTA principal. Texto navy garante contraste (8.1:1).
  primary: "bg-ss-green text-ss-navy hover:bg-[color-mix(in_oklab,var(--color-ss-green),white_18%)]",
  solid: "bg-ss-navy text-ss-white hover:bg-ss-purple",
  inverse: "bg-ss-white text-ss-navy hover:bg-ss-mist",
  outline:
    "border-2 border-ss-green text-[var(--ss-fg)] hover:bg-[color-mix(in_oklab,var(--color-ss-green)_16%,transparent)]",
  ghost: "text-[var(--ss-fg)] hover:bg-[color-mix(in_oklab,currentColor_8%,transparent)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-ss-small",
  md: "h-12 px-6 text-ss-body",
  lg: "h-14 px-8 text-ss-lead",
};

function Arrow() {
  // a Seta oficial (mono) em salto contínuo; no hover acelera via CSS
  return <Seta variant="salto" mono size="0.95em" className="ss-btn-arrow transition-transform duration-[var(--duration-ss-base)] group-hover/btn:translate-x-1" />;
}

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="ss-check size-[1.1em]">
      <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[1.1em] animate-spin motion-reduce:animate-none">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  loading?: boolean;
  /** Estado de sucesso: o check é desenhado. */
  success?: boolean;
  /** Atração magnética ao ponteiro (desktop, movimento completo). */
  magnetic?: boolean;
  /** Animação contínua (brilho, seta e pulso) sem depender de hover. */
  live?: boolean;
  /** Atraso do ciclo ao vivo, para não sincronizar vários botões. */
  liveDelay?: number;
  children: ReactNode;
  className?: string;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  live,
  className,
}: Pick<Common, "variant" | "size" | "className" | "live">) {
  return cn(base, "overflow-hidden", variants[variant], sizes[size], live && `ss-btn-live ss-btn-${variant}`, className);
}

type Ripple = { id: number; x: number; y: number };

/** Ondas a partir do ponto de toque; limpam sozinhas. */
function useRipples() {
  const [list, setList] = useState<Ripple[]>([]);
  const n = useRef(0);
  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++n.current;
    setList((l) => [...l.slice(-3), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 750);
  };
  const nodes = list.map((r) => <span key={r.id} aria-hidden className="ss-btn-ripple" style={{ left: r.x, top: r.y }} />);
  return { onPointerDown, nodes };
}

export function Button({
  variant,
  size,
  arrow,
  loading,
  success,
  magnetic,
  live,
  liveDelay,
  children,
  className,
  disabled,
  style,
  onPointerDown,
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  const rip = useRipples();
  const mag = useMagnetic<HTMLButtonElement>();
  const st = liveDelay ? ({ ...style, "--ss-live-delay": `${liveDelay}s` } as React.CSSProperties) : style;
  return (
    <motion.button
      ref={magnetic ? mag.ref : undefined}
      type="button"
      className={buttonClasses({ variant, size, live: live && !disabled && !loading && !success, className })}
      style={magnetic ? { ...st, ...mag.style } : st}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onPointerDown={(e) => {
        rip.onPointerDown(e);
        onPointerDown?.(e);
      }}
      {...(props as object)}
    >
      {rip.nodes}
      {loading ? <Spinner /> : success ? <Check /> : null}
      <span className="relative z-[2]">{children}</span>
      {arrow && !loading && !success ? <Arrow /> : null}
    </motion.button>
  );
}

export function ButtonLink({
  variant,
  size,
  arrow,
  live,
  liveDelay,
  children,
  className,
  style,
  onPointerDown,
  ...props
}: Omit<Common, "loading" | "success" | "magnetic"> & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const rip = useRipples();
  return (
    <a
      className={buttonClasses({ variant, size, live, className })}
      style={liveDelay ? ({ ...style, "--ss-live-delay": `${liveDelay}s` } as React.CSSProperties) : style}
      onPointerDown={(e) => {
        rip.onPointerDown(e);
        onPointerDown?.(e);
      }}
      {...props}
    >
      {rip.nodes}
      <span className="relative z-[2]">{children}</span>
      {arrow ? <Arrow /> : null}
    </a>
  );
}
