"use client";

/**
 * P2 · Palco com o nome atrás do palestrante — Smart Summit 2027
 * Quatro camadas em profundidade reagindo ao ponteiro:
 *   1. pattern oficial ao fundo  2. nome gigante (verde + vazado)
 *   3. palestrante recortado (PNG/WebP sem fundo)  4. blocos da marca à frente.
 * Setas (ou ← →) trocam o palestrante.
 *
 * Depende de: motion ^12, next/image, Tailwind 4 + styles/ds-tokens.css + ./palco-palestrante.css
 * Assets: /brand/elements/pattern-livre-v2.webp, seta-v2-roxo.webp, alvo-v2.webp e os recortes.
 */
import Image from "next/image";
import { asset } from "@/lib/ds/assets";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import "./palco-palestrante.css";

const ease = [0.22, 1, 0.36, 1] as const;

export type Palestrante = {
  id: string;
  /** Recorte sem fundo (WebP/PNG com transparência). */
  src: string;
  w: number;
  h: number;
  first: string;
  last: string;
  role: string;
  category: string;
};

/** Placeholders: troque pelos dados reais do backoffice. Não invente nomes. */
export const palestrantesExemplo: Palestrante[] = [
  { id: "r1", src: "/media/ref/ref-1-recorte.webp", w: 405, h: 597, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Top Speaker" },
  { id: "r2", src: "/media/ref/ref-2-recorte.webp", w: 796, h: 1100, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
];

function useClientReducedMotion() {
  const raw = useIsReduced();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!raw;
}

function NavArrow({ dir, onClick, label, src }: { dir: "prev" | "next"; onClick: () => void; label: string; src: string }) {
  return (
    <button type="button" className={`ss-focus ss-navarrow ss-navarrow--${dir}`} onClick={onClick} aria-label={label}>
      <span className="ss-navarrow__track" aria-hidden>
        <img src={src} alt="" draggable={false} className="ss-navarrow__img ss-navarrow__echo" />
        <img src={src} alt="" draggable={false} className="ss-navarrow__img ss-navarrow__echo ss-navarrow__echo--2" />
        <img src={src} alt="" draggable={false} className="ss-navarrow__img ss-navarrow__main" />
      </span>
    </button>
  );
}

export function PalcoPalestrante({
  palestrantes = palestrantesExemplo,
}: {
  palestrantes?: Palestrante[];
}) {
  const [i, setI] = useState(0);
  const reduce = useClientReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  // Cada camada anda numa direção e intensidade diferente = profundidade.
  const far = { x: useTransform(sx, (v) => v * -12), y: useTransform(sy, (v) => v * -8) };
  const mid = { x: useTransform(sx, (v) => v * -24), y: useTransform(sy, (v) => v * -10) };
  const near = { x: useTransform(sx, (v) => v * 14), y: useTransform(sy, (v) => v * 6) };
  const top = { x: useTransform(sx, (v) => v * 36), y: useTransform(sy, (v) => v * 22) };
  const r = palestrantes[i];
  const go = (d: number) => setI((v) => (v + d + palestrantes.length) % palestrantes.length);
  const seta = asset("/brand/elements/seta-v2-roxo.webp");

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Palestrantes em destaque"
      className="ss-surface-dark relative min-h-[680px] overflow-hidden bg-ss-navy"
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const b = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - b.left) / b.width - 0.5);
        py.set((e.clientY - b.top) / b.height - 0.5);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {/* 1. camada distante: pattern */}
      <motion.div aria-hidden style={far} className="absolute -inset-10 flex items-end opacity-[0.12]">
        <Image src={asset("/brand/elements/pattern-livre-v2.webp")} alt="" width={812} height={271} className="w-full" />
      </motion.div>
      <div aria-hidden className="absolute bottom-0 left-1/2 h-[70%] w-[60%] -translate-x-1/2 rounded-[50%] bg-ss-purple/45 blur-3xl" />

      {/* 2. camada média: nome gigante atrás do palestrante */}
      <motion.div aria-hidden style={mid} className="absolute inset-x-0 top-[10%] flex flex-col items-center leading-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col items-center"
          >
            <span className="text-[clamp(4rem,14vw,13rem)] font-semibold text-ss-green">{r.first}</span>
            <span className="text-[clamp(4rem,14vw,13rem)] text-transparent [-webkit-text-stroke:2px_var(--color-ss-white)]">
              {r.last}
            </span>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 3. camada próxima: recorte */}
      <motion.div style={near} className="absolute inset-x-0 bottom-0 flex h-[86%] justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            className="flex h-full items-end"
            initial={{ opacity: 0, y: 80, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            <Image
              src={asset(r.src)}
              alt=""
              width={r.w}
              height={r.h}
              sizes="60vw"
              priority
              draggable={false}
              className="pointer-events-none h-full w-auto max-w-none select-none [filter:var(--ss-cutout-filter)]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 4. camada frontal: blocos da marca */}
      <motion.div aria-hidden style={top} className="pointer-events-none absolute bottom-[12%] right-[10%] w-[9%] min-w-14">
        <Image src={seta} alt="" width={271} height={271} className="w-full" />
      </motion.div>
      <motion.div aria-hidden style={top} className="pointer-events-none absolute left-[12%] top-[56%] w-[6%] min-w-10">
        <Image src={asset("/brand/elements/alvo-v2.webp")} alt="" width={271} height={271} className="w-full" />
      </motion.div>

      {/* informações e controles */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 bg-gradient-to-t from-ss-navy via-ss-navy/80 to-transparent p-6 pt-20 sm:flex-row sm:items-end sm:justify-between sm:p-10">
        <div aria-live="polite">
          <p className="text-ss-small text-ss-green">{r.category}</p>
          <p className="text-ss-h2">
            <b>{r.first}</b> {r.last}
          </p>
          <p className="text-ss-small text-[var(--ss-fg-muted)]">{r.role}</p>
        </div>
        <div className="flex items-center gap-2">
          <NavArrow dir="prev" onClick={() => go(-1)} label="Palestrante anterior" src={seta} />
          <span className="w-12 text-center text-ss-small tabular-nums">
            {i + 1}/{palestrantes.length}
          </span>
          <NavArrow dir="next" onClick={() => go(1)} label="Próximo palestrante" src={seta} />
        </div>
      </div>
    </section>
  );
}
