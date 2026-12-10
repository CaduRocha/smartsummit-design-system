"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/ds/cn";
import { asset } from "@/lib/ds/assets";
import { Badge } from "./Badge";
import { Alvo, ConexaoViva, PatternVivo, Seta } from "./brand";
import { HoverLift } from "./motion/primitives";
import { Spotlight } from "./motion/effects";
import { useCountUp } from "./useCountUp";

type CardTone = "light" | "mist" | "dark" | "purple";
const toneCls: Record<CardTone, string> = {
  light: "ss-surface-light border border-[var(--ss-line)]",
  mist: "ss-surface-mist",
  dark: "ss-surface-dark",
  purple: "ss-surface-purple",
};

export type CardAccent = "none" | "seta" | "alvo" | "pattern" | "conexao";

/** Elemento oficial animado que vive dentro do card (decorativo, aria-hidden). */
function Accent({ kind }: { kind: CardAccent }) {
  switch (kind) {
    case "seta":
      return <Seta variant="trem" size="1.5rem" className="absolute right-6 top-6 z-[1]" />;
    case "alvo":
      return <Alvo respiro={false} size="9rem" className="pointer-events-none absolute -right-10 -top-10 z-0 opacity-70" />;
    case "pattern":
      return <PatternVivo rows={1} rowHeight={36} speed={26} className="absolute inset-x-0 bottom-0 z-0" />;
    case "conexao":
      return <ConexaoViva anchor="top-left" className="pointer-events-none absolute inset-0 z-0 opacity-30" />;
    default:
      return null;
  }
}

/**
 * Card — bloco base. interactive adiciona elevação, spotlight e realce de borda.
 * `live` liga a linha de corrente na base; `accent` coloca um elemento oficial animado dentro do card.
 */
export function Card({
  tone = "light",
  interactive,
  live,
  accent = "none",
  className,
  children,
  href,
}: {
  tone?: CardTone;
  interactive?: boolean;
  live?: boolean;
  accent?: CardAccent;
  className?: string;
  children: ReactNode;
  href?: string;
}) {
  const body = (
    <div
      className={cn(
        "relative flex h-full flex-col gap-4 rounded-ss-none p-6 sm:p-8",
        toneCls[tone],
        live && "ss-card-live",
        accent === "pattern" && "pb-14 sm:pb-16",
        interactive &&
          "transition-[box-shadow,border-color] duration-[var(--duration-ss-base)] hover:shadow-ss-raise",
        className,
      )}
    >
      <Accent kind={accent} />
      {interactive ? (
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 z-[3] h-0.5 origin-left scale-x-0 bg-ss-green transition-transform duration-[var(--duration-ss-slow)] ease-[var(--ease-ss-out)] group-hover/card:scale-x-100 group-focus-within/card:scale-x-100"
        />
      ) : null}
      {children}
    </div>
  );
  if (!interactive) return body;
  return (
    <HoverLift className="group/card h-full">
      <Spotlight className="h-full">
        {href ? (
          <a href={href} className="ss-focus block h-full">
            {body}
          </a>
        ) : (
          body
        )}
      </Spotlight>
    </HoverLift>
  );
}

/** MetricCard — número + rótulo. Use `pending` quando o dado ainda não existe (nunca inventar). */
export function MetricCard({
  value,
  suffix,
  label,
  caption,
  pending,
  tone = "dark",
}: {
  value?: number;
  suffix?: string;
  label: string;
  caption?: string;
  pending?: boolean;
  tone?: CardTone;
}) {
  const { ref, display } = useCountUp(value ?? 0);
  return (
    <div className={cn("flex h-full flex-col justify-between gap-8 p-6 sm:p-8", toneCls[tone])}>
      <p className="text-ss-small text-[var(--ss-fg-muted)]">{label}</p>
      <div>
        {pending ? (
          <p className="text-ss-h1 text-[var(--ss-fg-muted)]">
            <span aria-hidden>—</span>
            <span className="sr-only">Dado ainda não disponível</span>
          </p>
        ) : (
          <p className="text-ss-display font-semibold text-[var(--ss-fg)] tabular-nums">
            <span ref={ref}>{display}</span>
            {suffix ? <span className="ml-2 text-ss-h2 font-light text-[var(--ss-highlight)]">{suffix}</span> : null}
          </p>
        )}
        {caption ? <p className="mt-2 text-ss-caption text-[var(--ss-fg-muted)]">{caption}</p> : null}
        {pending ? (
          <Badge tone="outline" className="mt-3">
            A confirmar
          </Badge>
        ) : null}
      </div>
    </div>
  );
}

/** SpeakerCard — sem foto usa o Pattern oficial. Nome em SemiBold + sobrenome em Light (guia p. 14). */
export function SpeakerCardBlock({
  firstName,
  lastName,
  role,
  category,
  photo,
  tone = "purple",
}: {
  firstName: string;
  lastName: string;
  role: string;
  category?: string;
  photo?: string;
  tone?: "purple" | "dark";
}) {
  return (
    <HoverLift className="group/sp h-full">
      <article className={cn("flex h-full flex-col", toneCls[tone])}>
        <div className="relative aspect-square overflow-hidden bg-ss-navy">
          {photo ? (
            <Image
              src={asset(photo)}
              alt={`${firstName} ${lastName}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
              className="object-cover transition-transform duration-[var(--duration-ss-slow)] ease-[var(--ease-ss-out)] group-hover/sp:scale-[1.04] motion-reduce:transition-none"
            />
          ) : (
            // sem foto: o Pattern oficial em esteira, cobrindo o quadrado
            <PatternVivo rows={4} rowHeight={72} speed={22} className="absolute inset-0 h-full" />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-6">
          {category ? <p className="mb-2 text-ss-caption text-[var(--ss-fg-muted)]">{category}</p> : null}
          <h3 className="text-ss-h3">
            <span className="block font-semibold">{firstName}</span>
            <span className="block">{lastName}</span>
          </h3>
          <p className="mt-1 text-ss-small text-[var(--ss-highlight)]">{role}</p>
        </div>
      </article>
    </HoverLift>
  );
}
