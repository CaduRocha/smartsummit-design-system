"use client";

/**
 * X2 · Faixa que responde à rolagem — Smart Summit 2027
 * Marquee infinito: corre devagar sozinho, acelera com a velocidade da
 * rolagem e inverte o sentido quando o usuário rola para cima.
 * Botão de pausa (WCAG 2.2.2) e parado com movimento reduzido.
 *
 * Depende de: motion ^12, next/image, Tailwind 4 + styles/ds-tokens.css.
 * Assets: /brand/elements/seta-v2-roxo.webp, alvo-v2.webp, pattern-box-v2.webp
 */
import Image from "next/image";
import { asset } from "@/lib/ds/assets";
import { Button } from "../Button";
import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";

export const defaultWords = ["Investimentos", "Negócios", "Oportunidades", "Rio de Janeiro", "10 anos"];

export function FaixaRolagem({
  words = defaultWords,
  /** px por segundo parado */
  baseSpeed = 70,
}: {
  words?: string[];
  baseSpeed?: number;
}) {
  const reduce = useIsReduced();
  const [paused, setPaused] = useState(false);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-5, 1, 5], { clamp: false });
  const dir = useRef(1);
  const track = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (reduce || paused || !track.current) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    const w = track.current.scrollWidth / 2; // duas cópias: volta ao início sem emenda
    let next = x.get() - dir.current * (baseSpeed + Math.abs(f) * 40) * (delta / 1000);
    if (next <= -w) next += w;
    if (next > 0) next -= w;
    x.set(next);
  });

  const icons = [
    asset("/brand/elements/seta-v2-roxo.webp"),
    asset("/brand/elements/alvo-v2.webp"),
    asset("/brand/elements/pattern-box-v2.webp"),
  ];
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {words.map((w, i) => (
        <span key={w} className="flex items-center gap-8">
          <span className={`text-ss-display whitespace-nowrap ${i % 2 === 1 ? "font-semibold text-ss-green" : ""}`}>{w}</span>
          <Image src={icons[i % 3]} alt="" width={72} height={72} className="size-16 shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <section className="ss-surface-purple flex min-h-[380px] flex-col justify-center gap-8 bg-ss-purple py-12">
      <div className="overflow-hidden" aria-label={words.join(", ")} role="img">
        <motion.div ref={track} className="flex w-max" style={{ x }}>
          {row}
          {row}
        </motion.div>
      </div>
      {!reduce && (
        <Button size="sm" variant="inverse" className="self-center" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
          {paused ? "Retomar" : "Pausar"} faixa
        </Button>
      )}
    </section>
  );
}
