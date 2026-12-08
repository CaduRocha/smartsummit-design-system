"use client";

/**
 * H4 · Palco 3D guiado pelo scroll — Smart Summit 2027
 * A seção fica fixa (sticky) enquanto a rolagem gira o elemento 3D oficial
 * e troca três mensagens. Barra de progresso em três etapas.
 *
 * Depende de: motion ^12, next/image, Tailwind 4 + styles/ds-tokens.css.
 * Assets: /brand/3d/elemento-10anos.webp, /brand/elements/pattern-livre-v1.webp e -v2.webp
 */
import Image from "next/image";
import { asset } from "@/lib/ds/assets";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";

const ease = [0.22, 1, 0.36, 1] as const;

export type PalcoStep = { k: string; v: string; sub: string };

export const defaultSteps: PalcoStep[] = [
  { k: "Edição comemorativa", v: "10 anos", sub: "de Smart Summit" },
  { k: "Datas", v: "4 e 5", sub: "de março de 2027" },
  { k: "Local", v: "ExpoRio", sub: "Cidade Nova, Rio de Janeiro" },
];

/** Reduced motion só depois de montar, para não quebrar a hidratação. */
function useClientReducedMotion() {
  const raw = useIsReduced();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!raw;
}

export function PalcoScroll3D({
  steps = defaultSteps,
  headerOffset = "4rem",
}: {
  steps?: PalcoStep[];
  /** Altura do header fixo do site (o palco gruda logo abaixo dele). */
  headerOffset?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useClientReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const rotY = useTransform(p, [0, 1], [-28, 28]);
  const rotZ = useTransform(p, [0, 1], [-6, 6]);
  const scale = useTransform(p, [0, 0.5, 1], [0.85, 1.05, 0.9]);
  const bgX = useTransform(p, [0, 1], ["0%", "-30%"]);
  const last = steps.length - 1;
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(last, Math.floor(v * steps.length))));

  // Movimento reduzido: os três blocos lado a lado, sem sticky nem rotação.
  if (reduce) {
    return (
      <section className="ss-surface-dark bg-ss-navy">
        <div className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.k} className="bg-ss-navy p-8">
              <p className="text-ss-small text-ss-green">{s.k}</p>
              <p className="text-ss-display font-semibold">{s.v}</p>
              <p className="text-ss-small">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="ss-surface-dark relative bg-ss-navy" style={{ height: `${steps.length * 100}vh` }}>
      <div
        className="sticky grid min-h-[560px] items-center gap-6 overflow-hidden px-ss-gutter lg:grid-cols-2"
        style={{ top: headerOffset, height: `calc(100dvh - ${headerOffset})` }}
      >
        {/* Pattern oficial deslizando ao fundo */}
        <motion.div aria-hidden style={{ x: bgX }} className="absolute inset-y-0 left-0 -z-10 flex w-[200%] items-center opacity-[0.07]">
          <Image src={asset("/brand/elements/pattern-livre-v1.webp")} alt="" width={812} height={271} className="w-1/2" />
          <Image src={asset("/brand/elements/pattern-livre-v2.webp")} alt="" width={812} height={271} className="w-1/2" />
        </motion.div>

        {/* Mensagens + progresso */}
        <div className="relative z-10 order-2 flex flex-col gap-6 lg:order-1">
          <div className="flex gap-2" aria-hidden>
            {steps.map((_, i) => (
              <span key={i} className="h-1 w-12 overflow-hidden bg-ss-white/15">
                <motion.span
                  className="block h-full origin-left bg-ss-green"
                  animate={{ scaleX: i <= step ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />
              </span>
            ))}
          </div>
          <div className="relative min-h-56" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease }}
              >
                <p className="text-ss-small text-ss-green">{steps[step].k}</p>
                <p className="text-ss-display-xl font-semibold">{steps[step].v}</p>
                <p className="text-ss-lead text-[var(--ss-fg-muted)]">{steps[step].sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Elemento 3D oficial girando com a rolagem */}
        <div className="order-1 mx-auto w-full max-w-[22rem] [perspective:1000px] lg:order-2 lg:max-w-[30rem]">
          <motion.div style={{ rotateY: rotY, rotateZ: rotZ, scale }}>
            <Image
              src={asset("/brand/3d/elemento-10anos.webp")}
              alt=""
              width={919}
              height={864}
              priority
              className="w-full [filter:var(--ss-depth-filter)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
