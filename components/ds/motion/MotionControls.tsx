"use client";

/**
 * MotionControls — painel flutuante para validar o movimento:
 * nível (auto / full / lite / reduzido), pausa global e rolagem suave.
 * Acessível por teclado (Esc fecha), estados anunciados com aria-pressed.
 */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { useTags } from "./Etiquetas";
import { useMotionSettings, type LevelOverride } from "./MotionProvider";
import { duration, ease } from "./tokens";

const levels: { v: LevelOverride; label: string }[] = [
  { v: "auto", label: "Auto" },
  { v: "full", label: "Full" },
  { v: "lite", label: "Lite" },
  { v: "reduced", label: "Reduzido" },
];
const levelName = { full: "Full", lite: "Lite", reduced: "Reduzido" } as const;

function Toggle({ on, onClick, children, hint }: { on: boolean; onClick: () => void; children: string; hint: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="ss-focus flex w-full items-center justify-between gap-4 py-2 text-left text-ss-small"
    >
      <span className="flex flex-col">
        <b>{children}</b>
        <span className="text-ss-caption text-[var(--ss-fg-muted)]">{hint}</span>
      </span>
      <span aria-hidden className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-ss-green" : "bg-ss-white/20")}>
        <span className={cn("absolute top-1 size-4 rounded-full bg-ss-white transition-transform", on ? "translate-x-6" : "translate-x-1")} />
      </span>
    </button>
  );
}

export function MotionControls() {
  const s = useMotionSettings();
  const [tags, setTags] = useTags();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <div className="ss-surface-dark fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            id="ss-motion-panel"
            role="dialog"
            aria-label="Controles de movimento"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: duration.normal, ease: ease.outExpo.bezier }}
            className="w-[min(20rem,calc(100vw-2rem))] border border-[var(--ss-line)] bg-ss-navy p-5 shadow-ss-overlay"
          >
            <p className="text-ss-caption text-[var(--ss-fg-muted)]">
              Nível ativo: <b className="text-ss-green">{levelName[s.level]}</b>
              {s.system.reduced ? " · sistema pede movimento reduzido" : s.override === "auto" ? (s.system.coarse || s.system.narrow ? " · detectado: tela pequena ou toque" : " · detectado: desktop") : " · simulado"}
            </p>
            <fieldset className="mt-3">
              <legend className="mb-2 text-ss-small font-semibold">Nível de movimento</legend>
              <div className="grid grid-cols-4 gap-px bg-[var(--ss-line)]">
                {levels.map((l) => (
                  <button
                    key={l.v}
                    type="button"
                    aria-pressed={s.override === l.v}
                    onClick={() => s.setOverride(l.v)}
                    className={cn(
                      "ss-focus py-2 text-ss-caption transition-colors",
                      s.override === l.v ? "bg-ss-green font-semibold text-ss-navy" : "bg-ss-navy hover:bg-ss-white/10",
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-3 divide-y divide-[var(--ss-line)]">
              <Toggle on={s.paused} onClick={() => s.setPaused(!s.paused)} hint="Congela timelines, loops, vídeos e CSS">
                Pausar animações
              </Toggle>
              <Toggle on={s.smooth} onClick={() => s.setSmooth(!s.smooth)} hint="Lenis; opcional, desligado por padrão">
                Rolagem suave
              </Toggle>
              <Toggle on={tags} onClick={() => setTags(!tags)} hint="Nome de cada bloco no canto, para referenciar">
                Mostrar etiquetas
              </Toggle>
            </div>
            <p className="mt-3 text-ss-caption text-[var(--ss-fg-muted)]">Para rever entradas já tocadas, use “Repetir” nas demos ou recarregue.</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="ss-motion-panel"
        onClick={() => setOpen((v) => !v)}
        className="ss-focus flex items-center gap-2 border border-[var(--ss-line)] bg-ss-navy px-4 py-2.5 text-ss-small font-semibold shadow-ss-overlay transition-colors hover:border-ss-green"
      >
        <span aria-hidden className={cn("size-2 rounded-full", s.paused ? "bg-ss-white/40" : s.level === "reduced" ? "bg-ss-white" : "bg-ss-green")} />
        Motion · {s.paused ? "pausado" : levelName[s.level]}
      </button>
    </div>
  );
}
