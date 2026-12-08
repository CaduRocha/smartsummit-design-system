"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Experience } from "./Frame";

const ease = m.ease.out;
const base = "ss-focus relative inline-flex h-14 select-none items-center justify-center gap-3 overflow-hidden px-8 text-ss-body font-semibold";

/* =============================== B1 · Magnético + preenchimento direcional =============================== */
function Magnetic({ children, className, fill }: { children: ReactNode; className?: string; fill: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 });
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);
  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x, y }}
      className={cn(base, className)}
      onPointerEnter={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOrigin({ x: e.clientX - r.left, y: e.clientY - r.top });
        setOn(true);
      }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOrigin({ x: e.clientX - r.left, y: e.clientY - r.top });
        setOn(false);
        x.set(0);
        y.set(0);
      }}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
    >
      <motion.span
        aria-hidden
        className={cn("absolute size-[300%] rounded-full", fill)}
        style={{ left: origin.x, top: origin.y, translateX: "-50%", translateY: "-50%" }}
        initial={false}
        animate={{ scale: on ? 1 : 0 }}
        transition={{ duration: 0.55, ease }}
      />
      <span className="relative z-10 transition-colors duration-300">{children}</span>
    </motion.button>
  );
}

export function B1() {
  return (
    <Experience
      code="B1"
      title="Botão magnético com preenchimento"
      description="O botão é atraído pelo ponteiro e a cor de preenchimento nasce do ponto exato por onde o ponteiro entrou, e sai pelo ponto de saída. No toque, só o preenchimento."
      tags={["Botões", "Ponteiro"]}
      replay={false}
    >
      {() => (
        <div className="grid gap-px bg-[var(--ss-line)] md:grid-cols-2">
          <div className="flex min-h-72 flex-wrap items-center justify-center gap-6 bg-ss-navy p-10">
            <Magnetic className="border-2 border-ss-green text-ss-white hover:text-ss-navy" fill="bg-ss-green">
              Garanta seu ingresso
            </Magnetic>
            <Magnetic className="bg-ss-white text-ss-navy hover:text-ss-white" fill="bg-ss-purple">
              Ver programação
            </Magnetic>
          </div>
          <div className="flex min-h-72 flex-wrap items-center justify-center gap-6 bg-ss-white p-10">
            <Magnetic className="bg-ss-green text-ss-navy hover:text-ss-white" fill="bg-ss-navy">
              Garanta seu ingresso
            </Magnetic>
            <Magnetic className="border-2 border-ss-navy text-ss-navy hover:text-ss-white" fill="bg-ss-purple">
              Seja palestrante
            </Magnetic>
          </div>
        </div>
      )}
    </Experience>
  );
}

/* =============================== B2 · Texto que rola + seta =============================== */
function Roll({ label, className, arrow = true }: { label: string; className?: string; arrow?: boolean }) {
  const [h, setH] = useState(false);
  const letters = [...label];
  return (
    <button
      type="button"
      className={cn(base, className)}
      onPointerEnter={() => setH(true)}
      onPointerLeave={() => setH(false)}
      onFocus={() => setH(true)}
      onBlur={() => setH(false)}
      aria-label={label}
    >
      <span aria-hidden className="relative flex overflow-hidden">
        {letters.map((c, i) => (
          <span key={i} className="relative inline-block overflow-hidden">
            <motion.span
              className="block"
              animate={{ y: h ? "-100%" : "0%" }}
              transition={{ duration: 0.45, ease, delay: i * 0.018 }}
            >
              {c === " " ? " " : c}
            </motion.span>
            <motion.span
              className="absolute left-0 top-full block"
              animate={{ y: h ? "-100%" : "0%" }}
              transition={{ duration: 0.45, ease, delay: i * 0.018 }}
            >
              {c === " " ? " " : c}
            </motion.span>
          </span>
        ))}
      </span>
      {arrow ? (
        <span aria-hidden className="relative block size-5 overflow-hidden">
          <motion.svg viewBox="0 0 20 20" className="absolute inset-0" animate={{ x: h ? 24 : 0 }} transition={{ duration: 0.35, ease }}>
            <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </motion.svg>
          <motion.svg viewBox="0 0 20 20" className="absolute inset-0" initial={{ x: -24 }} animate={{ x: h ? 0 : -24 }} transition={{ duration: 0.35, ease, delay: 0.08 }}>
            <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </motion.svg>
        </span>
      ) : null}
    </button>
  );
}

export function B2() {
  return (
    <Experience
      code="B2"
      title="Texto que rola e seta que troca"
      description="As letras rolam para cima em cascata e a seta sai pela direita enquanto outra entra pela esquerda. Discreto, funciona bem em toda a navegação."
      tags={["Botões", "Tipografia"]}
      replay={false}
    >
      {() => (
        <div className="grid gap-px bg-[var(--ss-line)] md:grid-cols-2">
          <div className="flex min-h-72 flex-wrap items-center justify-center gap-6 bg-ss-navy p-10">
            <Roll label="Garanta seu ingresso" className="bg-ss-green text-ss-navy" />
            <Roll label="Ver palestrantes" className="text-ss-white" />
          </div>
          <div className="flex min-h-72 flex-wrap items-center justify-center gap-6 bg-ss-white p-10">
            <Roll label="Inscreva-se" className="bg-ss-navy text-ss-white" />
            <Roll label="Programação" className="border-2 border-ss-green text-ss-navy" arrow={false} />
          </div>
        </div>
      )}
    </Experience>
  );
}

/* =============================== B3 · Estados e contorno =============================== */
function StatefulButton() {
  const [st, setSt] = useState<"idle" | "loading" | "done">("idle");
  const go = () => {
    if (st !== "idle") return;
    setSt("loading");
    window.setTimeout(() => setSt("done"), 1500);
    window.setTimeout(() => setSt("idle"), 3200);
  };
  return (
    <div className="flex h-14 items-center justify-center">
      <motion.button
        type="button"
        onClick={go}
        aria-live="polite"
        aria-busy={st === "loading"}
        layout
        className={cn("ss-focus flex h-14 items-center justify-center overflow-hidden bg-ss-green font-semibold text-ss-navy", st === "idle" ? "px-8" : "w-14 rounded-full")}
        transition={{ duration: 0.45, ease: m.ease.inOut }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {st === "idle" ? (
            <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
              Reservar ingresso
            </motion.span>
          ) : st === "loading" ? (
            <motion.svg key="l" viewBox="0 0 24 24" className="size-6" initial={{ opacity: 0 }} animate={{ opacity: 1, rotate: 360 }} exit={{ opacity: 0 }} transition={{ rotate: { duration: 0.9, repeat: Infinity, ease: "linear" } }}>
              <title>Carregando</title>
              <path d="M21 12a9 9 0 1 1-9-9" fill="none" stroke="currentColor" strokeWidth="3" />
            </motion.svg>
          ) : (
            <motion.svg key="d" viewBox="0 0 24 24" className="size-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <title>Concluído</title>
              <motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease }} />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

function TraceButton({ label, dark }: { label: string; dark?: boolean }) {
  const [h, setH] = useState(false);
  return (
    <button
      type="button"
      className={cn(base, dark ? "text-ss-white" : "text-ss-navy")}
      onPointerEnter={() => setH(true)}
      onPointerLeave={() => setH(false)}
      onFocus={() => setH(true)}
      onBlur={() => setH(false)}
    >
      <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
        <rect x="1" y="1" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" />
        <motion.rect
          x="1"
          y="1"
          style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }}
          fill="none"
          stroke="var(--color-ss-green)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: h ? 1 : 0 }}
          transition={{ duration: 0.8, ease }}
        />
      </svg>
      <span className="relative">{label}</span>
    </button>
  );
}

function ShineButton() {
  return (
    <motion.button type="button" whileHover="h" whileFocus="h" initial="r" className={cn(base, "bg-ss-purple text-ss-white")}>
      <motion.span
        aria-hidden
        className="absolute inset-y-0 w-1/3 -skew-x-12 bg-ss-white/30"
        variants={{ r: { left: "-40%" }, h: { left: "120%" } }}
        transition={{ duration: 0.7, ease }}
      />
      <span className="relative">Ofertas para grupos</span>
    </motion.button>
  );
}

export function B3() {
  return (
    <Experience
      code="B3"
      title="Estados, contorno e brilho"
      description="Três comportamentos: o CTA vira carregamento e confirma com check desenhado; o contorno verde se desenha em volta no hover; e uma faixa de luz atravessa o botão."
      tags={["Botões", "Estados"]}
      replay={false}
    >
      {() => (
        <div className="grid gap-px bg-[var(--ss-line)] md:grid-cols-3">
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 bg-ss-navy p-8">
            <StatefulButton />
            <p className="text-ss-caption text-[var(--ss-fg-muted)]">Clique para simular</p>
          </div>
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 bg-ss-white p-8">
            <TraceButton label="Seja palestrante" />
          </div>
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 bg-ss-navy p-8">
            <ShineButton />
            <TraceButton label="Informações gerais" dark />
          </div>
        </div>
      )}
    </Experience>
  );
}
