"use client";

/**
 * P2 · Top Speaker (palco do palestrante) — Smart Summit 2027
 * Degradê da marca (roxo → navy → verde-água), foto do palestrante no centro e o nome ao lado.
 * Cubos da marca (face navy com a Seta, laterais verdes) flutuam em segundo plano, atrás da foto:
 * o maior desfocado à esquerda, os pequenos nítidos. Cada grupo reage ao ponteiro com intensidade diferente.
 * Chevrons verdes nas laterais (ou ← →) trocam o palestrante.
 *
 * Depende de: motion ^12, next/image, Tailwind 4 + styles/ds-tokens.css + ./palco-palestrante.css
 */
import Image from "next/image";
import { asset, media } from "@/lib/ds/assets";
import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { cn } from "@/lib/ds/cn";
import { SetaShape } from "../brand/Seta";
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
  /** Cargo; "\n" quebra a linha (ex.: "Fundador e CEO\nda Empresa"). */
  role: string;
  category: string;
};

const role = "Cargo\nna Empresa";
/** Placeholders: troque pelos dados reais do backoffice. Não invente nomes. */
export const palestrantesExemplo: Palestrante[] = [
  { id: "p1", src: media.palestrante1, w: 630, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p2", src: media.palestrante2, w: 630, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p3", src: media.palestrante3, w: 840, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p4", src: media.palestrante4, w: 840, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p5", src: media.palestrante5, w: 630, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p6", src: media.palestrante6, w: 630, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
  { id: "p7", src: media.palestrante7, w: 630, h: 604, first: "Nome", last: "Sobrenome", role, category: "Top Speaker" },
];

function useClientReducedMotion() {
  const raw = useIsReduced();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!raw;
}

/** Cubo da marca: frente navy com a Seta verde, laterais verdes, base clara. Estático; só flutua (transform). */
function Cubo({
  size,
  blur = 0,
  ry = 28,
  rx = 12,
  float = 0,
  className,
}: {
  size: string;
  blur?: number;
  ry?: number;
  rx?: number;
  float?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("ss-cubo", className)} style={{ "--c": size, "--f": `${float}s` } as CSSProperties}>
      <div className="ss-cubo-blur" style={blur ? { filter: `blur(${blur}px)` } : undefined}>
        <div className="ss-cubo-box" style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }}>
          <span className="ss-cubo-f ss-cubo-front">
            <SetaShape style={{ width: "38%", height: "auto" }} />
          </span>
          <span className="ss-cubo-f ss-cubo-back" />
          <span className="ss-cubo-f ss-cubo-left" />
          <span className="ss-cubo-f ss-cubo-right" />
          <span className="ss-cubo-f ss-cubo-top" />
          <span className="ss-cubo-f ss-cubo-bottom" />
        </div>
      </div>
    </div>
  );
}

/** Chevron fino verde das laterais. */
function Chevron({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "ss-focus absolute top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center text-ss-green transition-transform duration-300 hover:scale-110",
        dir === "prev" ? "left-3 sm:left-[9%]" : "right-3 sm:right-[9%]",
      )}
    >
      <svg viewBox="0 0 24 40" className="h-10 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir === "prev" ? "M20 4 4 20l16 16" : "M4 4l16 16L4 36"} />
      </svg>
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
  const far = { x: useTransform(sx, (v) => v * -14), y: useTransform(sy, (v) => v * -10) };
  const near = { x: useTransform(sx, (v) => v * 10), y: useTransform(sy, (v) => v * 6) };
  const front = { x: useTransform(sx, (v) => v * 34), y: useTransform(sy, (v) => v * 20) };
  const r = palestrantes[i];
  const go = (d: number) => setI((v) => (v + d + palestrantes.length) % palestrantes.length);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Top speakers"
      className="ss-surface-dark ss-palco-bg relative isolate overflow-hidden"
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
      {/* cubos distantes: pequenos e nítidos */}
      <motion.div aria-hidden style={far} className="pointer-events-none absolute inset-0">
        <Cubo size="clamp(1.5rem,2.4vw,2.5rem)" ry={-30} rx={10} float={0} className="left-[34%] top-[35%] max-lg:hidden" />
        <Cubo size="clamp(3.5rem,6vw,6rem)" ry={62} rx={12} float={1.4} className="right-[19%] top-[14%]" />
        <Cubo size="clamp(2rem,3.4vw,3.5rem)" ry={38} rx={28} blur={2} float={2.6} className="right-[25%] top-[68%] max-lg:hidden" />
      </motion.div>

      {/* cubo grande desfocado em segundo plano, à esquerda, longe da foto */}
      <motion.div aria-hidden style={front} className="pointer-events-none absolute inset-0">
        <Cubo size="clamp(5rem,10vw,10rem)" ry={26} rx={10} blur={5} float={0.7} className="left-[7%] top-[32%] max-lg:hidden" />
      </motion.div>

      {/* palco: foto no centro, nome ao lado */}
      <div className="relative z-10 mx-auto grid min-h-[36rem] max-w-[100rem] grid-cols-1 content-center items-center gap-8 px-16 py-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
        <div aria-hidden className="hidden lg:block" />

        <motion.div style={near} className="mx-auto w-[min(70vw,22rem)] lg:w-[clamp(18rem,25vw,25rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 60, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.7, ease }}
            >
              <Image
                src={asset(r.src)}
                alt=""
                width={r.w}
                height={r.h}
                sizes="(min-width: 1024px) 25vw, 70vw"
                priority
                draggable={false}
                className="pointer-events-none block aspect-square w-full select-none object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={r.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <span className="sr-only">{r.category}: </span>
              <p className="text-[clamp(1.5rem,2.2vw,2.25rem)] font-semibold leading-tight tracking-[0.06em] text-ss-green">
                {r.first} {r.last}
              </p>
              <p className="mt-2 whitespace-pre-line text-[clamp(1rem,1.25vw,1.25rem)] leading-snug tracking-[0.06em] text-ss-white">{r.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Chevron dir="prev" onClick={() => go(-1)} label="Palestrante anterior" />
      <Chevron dir="next" onClick={() => go(1)} label="Próximo palestrante" />
      <p className="sr-only" aria-live="polite">
        {i + 1} de {palestrantes.length}
      </p>
    </section>
  );
}
