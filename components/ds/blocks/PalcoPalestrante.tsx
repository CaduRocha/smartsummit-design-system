"use client";

/**
 * P2 · Palco do palestrante — Smart Summit 2027
 * Foto do palestrante (com o fundo original) no centro e o nome ao lado.
 * Camadas em profundidade reagindo ao ponteiro:
 *   1. pattern oficial ao fundo  2. nome (verde + vazado) ao lado da foto
 *   3. foto do palestrante no centro  4. blocos da marca à frente.
 * Setas (ou ← →) trocam o palestrante.
 *
 * Depende de: motion ^12, next/image, Tailwind 4 + styles/ds-tokens.css + ./palco-palestrante.css
 * Assets: /brand/elements/pattern-livre-v2.webp, seta-v2-roxo.webp, alvo-v2.webp e as fotos dos palestrantes.
 */
import Image from "next/image";
import { asset, media } from "@/lib/ds/assets";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { Dados3D } from "../brand/Dados3D";
import "./palco-palestrante.css";

const ease = [0.22, 1, 0.36, 1] as const;

export type Palestrante = {
  id: string;
  /** Foto do palestrante, com o fundo original (exibida quadrada, ancorada no topo). */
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
  { id: "p1", src: media.palestrante1, w: 630, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Top Speaker" },
  { id: "p2", src: media.palestrante2, w: 630, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
  { id: "p3", src: media.palestrante3, w: 840, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
  { id: "p4", src: media.palestrante4, w: 840, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
  { id: "p5", src: media.palestrante5, w: 630, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
  { id: "p6", src: media.palestrante6, w: 630, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
  { id: "p7", src: media.palestrante7, w: 630, h: 604, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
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

      {/* palco: foto no centro, nome ao lado */}
      <div className="relative z-[1] mx-auto grid min-h-[680px] max-w-[84rem] grid-cols-1 content-center items-center gap-8 px-6 pb-36 pt-14 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:pb-32">
        <div aria-hidden className="hidden lg:block" />

        {/* 3. camada próxima: foto do palestrante */}
        <motion.div style={near} className="mx-auto w-[min(78vw,24rem)] lg:w-[clamp(18rem,28vw,26rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
              className="shadow-[0_30px_60px_-20px_rgba(0,0,20,0.7)]"
            >
              <Image
                src={asset(r.src)}
                alt=""
                width={r.w}
                height={r.h}
                sizes="(min-width: 1024px) 28vw, 78vw"
                priority
                draggable={false}
                className="pointer-events-none block aspect-square w-full select-none object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* 2. camada média: nome ao lado da foto */}
        <motion.div style={mid} className="min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={r.id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6, ease }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <p className="mb-3 text-ss-small text-ss-green">{r.category}</p>
              <p className="flex flex-col leading-[0.95]">
                <span className="text-[clamp(1.75rem,3vw,3rem)] font-semibold text-ss-green">{r.first}</span>
                <span className="text-[clamp(1.75rem,3vw,3rem)] font-semibold text-ss-green">{r.last}</span>
              </p>
              <p className="mt-4 text-ss-small text-[var(--ss-fg-muted)]">{r.role}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 4. camada frontal: blocos da marca */}
      <motion.div aria-hidden style={top} className="pointer-events-none absolute right-[8%] top-[6%] z-[2] w-[11%] min-w-20">
        <Dados3D variant="giro" single />
      </motion.div>
      <motion.div aria-hidden style={top} className="pointer-events-none absolute left-[12%] top-[56%] w-[6%] min-w-10">
        <Image src={asset("/brand/elements/alvo-v2.webp")} alt="" width={271} height={271} className="w-full" />
      </motion.div>

      {/* controles */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center p-6 sm:justify-end sm:p-10">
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
