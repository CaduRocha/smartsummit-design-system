"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { motionTokens as m } from "@/lib/ds/tokens";
import { Badge, Button } from "@/components/ds";

/* ------------------------------------------------------------------
   Seleção: o visitante marca as experiências preferidas (lembradas no
   navegador) e copia a lista para aprovar a implementação.
   ------------------------------------------------------------------ */
type Sel = { picked: string[]; toggle: (code: string) => void; clear: () => void };
const SelCtx = createContext<Sel>({ picked: [], toggle: () => {}, clear: () => {} });
const KEY = "ss-motion-lab-picks";

export function SelectionProvider({ children, storageKey = KEY }: { children: ReactNode; storageKey?: string }) {
  const [picked, setPicked] = useState<string[]>([]);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(v)) setPicked(v.filter((x) => typeof x === "string"));
    } catch {}
  }, [storageKey]);
  const save = (v: string[]) => {
    setPicked(v);
    try {
      localStorage.setItem(storageKey, JSON.stringify(v));
    } catch {}
  };
  const toggle = useCallback(
    (code: string) => save(picked.includes(code) ? picked.filter((c) => c !== code) : [...picked, code].sort()),
    [picked],
  );
  return <SelCtx.Provider value={{ picked, toggle, clear: () => save([]) }}>{children}</SelCtx.Provider>;
}
export const useSelection = () => useContext(SelCtx);

export const catalog: Record<string, string> = {};

/* ------------------------------------------------------------------
   Moldura de cada experiência: código, título, descrição, custo,
   botões Repetir e Escolher. O palco recebe uma chave de replay.
   ------------------------------------------------------------------ */
export function Experience({
  code,
  title,
  description,
  tags = [],
  cost = "Leve",
  stage = "dark",
  replay = true,
  stageClassName,
  lazy = true,
  children,
}: {
  lazy?: boolean;
  code: string;
  title: string;
  description: string;
  tags?: string[];
  cost?: "Leve" | "Médio" | "Alto";
  stage?: "dark" | "light" | "mist" | "purple";
  replay?: boolean;
  stageClassName?: string;
  children: (replayKey: number) => ReactNode;
}) {
  const [k, setK] = useState(0);
  const { picked, toggle } = useSelection();
  const on = picked.includes(code);
  catalog[code] = title;
  const stageTone = { dark: "ss-surface-dark", light: "ss-surface-light", mist: "ss-surface-mist", purple: "ss-surface-purple" }[stage];
  return (
    <article id={code.toLowerCase()} aria-labelledby={`${code}-t`} className="scroll-mt-32 border-b border-[var(--ss-line)]">
      <header className="ss-surface-light flex flex-col gap-4 px-ss-gutter py-6 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-3xl flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="navy">{code}</Badge>
            <Badge tone="outline">Custo {cost.toLowerCase()}</Badge>
            {tags.map((t) => (
              <Badge key={t} tone="outline">
                {t}
              </Badge>
            ))}
          </div>
          <h3 id={`${code}-t`} className="text-ss-h2">
            {title}
          </h3>
          <p className="text-ss-body text-[var(--ss-fg-muted)]">{description}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          {replay ? (
            <Button size="sm" variant="ghost" onClick={() => setK((v) => v + 1)} aria-label={`Repetir ${code}`}>
              Repetir
            </Button>
          ) : null}
          <Button size="sm" variant={on ? "primary" : "outline"} aria-pressed={on} onClick={() => toggle(code)}>
            {on ? "Escolhida" : "Escolher"}
          </Button>
        </div>
      </header>
      <div className={cn(stageTone, "relative isolate overflow-clip", lazy && "[content-visibility:auto] [contain-intrinsic-size:auto_640px]", stageClassName)}>
        {children(k)}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------
   Barra de seleção fixa
   ------------------------------------------------------------------ */
export function SelectionBar() {
  const { picked, clear } = useSelection();
  const [copied, setCopied] = useState(false);
  const text = picked.map((c) => `${c} · ${catalog[c] ?? ""}`).join("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Motion Lab · Smart Summit 2027 · seleção\n${text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <AnimatePresence>
      {picked.length ? (
        <motion.div
          role="region"
          aria-label="Sua seleção"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: m.duration.base, ease: m.ease.out }}
          className="ss-surface-dark fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-3xl flex-col gap-3 p-4 shadow-ss-overlay sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="text-ss-small font-semibold">
              {picked.length} {picked.length === 1 ? "experiência escolhida" : "experiências escolhidas"}
            </p>
            <p className="truncate text-ss-caption text-[var(--ss-fg-muted)]">{picked.join(" · ")}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button size="sm" variant="ghost" onClick={clear}>
              Limpar
            </Button>
            <Button size="sm" variant="primary" onClick={copy}>
              {copied ? "Copiado" : "Copiar seleção"}
            </Button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "Seleção copiada" : ""}
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* Cabeçalho de grupo */
export function Group({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
      <div className="ss-surface-mist border-b border-[var(--ss-line)] px-ss-gutter py-10">
        <h2 id={`${id}-h`} className="text-ss-h1">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-ss-body text-[var(--ss-fg-muted)]">{intro}</p>
      </div>
      {children}
    </section>
  );
}

/** Preferência de movimento só no cliente: evita HTML diferente entre servidor e navegador. */
export function useClientReducedMotion() {
  const raw = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!raw;
}
