"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { asset, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Seta } from "./brand";
import "./blocks/palco-palestrante.css";

/**
 * SpeakerCard: foto quadrada com o fundo original (ancorada no topo) e, logo abaixo, plaquinha navy
 * com o nome em verde e o cargo em branco (quebras de linha do cargo com "\n").
 *
 * SpeakerCarousel: `fundo` liga o degradê da marca (o mesmo do Top Speaker, sem elementos). Trilho com rolagem por snap e Seta oficial (uma, 2.5rem) em cada lateral,
 * na altura do meio da foto do palestrante.
 * Grade estática: classe .t6-grid em app/motion-lab/_lab/lab-extras.css (2 / 3 / 4 colunas).
 */
const ease = m.ease.out;

export type SpeakerSample = { id: string; first: string; last: string; role: string; src: string; w: number; h: number };

const role = "Cargo\nna Empresa";
const sq = { w: 630, h: 604 };
const wide = { w: 840, h: 604 };

/** Fotos enviadas (fundo original); nomes e cargos ilustrativos até a confirmação. */
export const speakerSamples: SpeakerSample[] = [
  { id: "p1", first: "Nome", last: "Sobrenome", role, src: media.palestrante1, ...sq },
  { id: "p2", first: "Nome", last: "Sobrenome", role, src: media.palestrante2, ...sq },
  { id: "p3", first: "Nome", last: "Sobrenome", role, src: media.palestrante3, ...wide },
  { id: "p4", first: "Nome", last: "Sobrenome", role, src: media.palestrante4, ...wide },
  { id: "p5", first: "Nome", last: "Sobrenome", role, src: media.palestrante5, ...sq },
  { id: "p6", first: "Nome", last: "Sobrenome", role, src: media.palestrante6, ...sq },
  { id: "p7", first: "Nome", last: "Sobrenome", role, src: media.palestrante7, ...sq },
];

export const glass =
  "border border-white/15 bg-[color-mix(in_oklab,white_7%,transparent)] backdrop-blur-xl [box-shadow:inset_0_1px_0_color-mix(in_oklab,white_25%,transparent)]";

/** Mantido por compatibilidade: o card atual não precisa de filtro SVG. */
export function SpeakerCardDefs() {
  return null;
}

function useReduce() {
  const reduceRaw = useIsReduced();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduceRaw;
}

export function SpeakerCard({ s, i = 0, className }: { s: SpeakerSample; i?: number; className?: string }) {
  const reduce = useReduce();
  return (
    <motion.article
      aria-label={`${s.first} ${s.last}, ${s.role.replace(/\n/g, " ")}`}
      className={cn("group flex flex-col gap-3", className)}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease, delay: 0.05 + Math.min(i, 6) * 0.08 }}
    >
      <div className="relative" data-speaker-photo>
        <Image
          src={asset(s.src)}
          alt=""
          width={s.w}
          height={s.h}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 50vw"
          draggable={false}
          className="relative block aspect-square w-full select-none object-cover object-top"
        />
      </div>
      {/* plaquinha navy: nome em verde, cargo em branco */}
      <div className="flex min-h-[4.75rem] flex-1 flex-col justify-center bg-ss-navy px-4 py-3">
        <p className="text-[clamp(0.9rem,1.1vw,1rem)] font-semibold leading-tight tracking-[0.02em] text-ss-green">
          {s.first} {s.last}
        </p>
        <p className="mt-1.5 whitespace-pre-line text-[0.7rem] leading-[1.3] text-white/85">{s.role}</p>
      </div>
    </motion.article>
  );
}

/** Carrossel de palestrantes: 2 / 3 / 4 por vez; Setas oficiais nas laterais, no meio da foto. */
export function SpeakerCarousel({
  speakers,
  label = "Palestrantes",
  fundo = false,
  className,
}: {
  speakers: SpeakerSample[];
  label?: string;
  /** true: degradê da marca do Top Speaker atrás do carrossel (sem elementos) */
  fundo?: boolean;
  className?: string;
}) {
  const reduce = useReduce();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [arrowTop, setArrowTop] = useState<number | null>(null);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    // altura do meio da foto, relativa ao carrossel
    const photo = el.querySelector<HTMLElement>("[data-speaker-photo]");
    if (photo) {
      // foto quadrada: meio = topo do trilho + padding de cima + metade da largura (ignora a animação de entrada)
      const padTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
      setArrowTop(el.offsetTop + padTop + photo.offsetWidth / 2);
    }
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    el?.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    if (el) ro.observe(el);
    return () => {
      el?.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update, speakers.length]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "ss-focus absolute z-10 inline-flex -translate-y-1/2 items-center justify-center p-1 transition-opacity duration-300 disabled:cursor-default disabled:opacity-25";
  const top = arrowTop == null ? { top: "40%" } : { top: arrowTop };

  const carousel = (
    <section
      ref={root}
      aria-roledescription="carrossel"
      aria-label={label}
      className={cn("relative px-10 sm:px-14", fundo && "mx-auto max-w-[70rem]", !fundo && className)}
    >
      <div
        ref={track}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {speakers.map((s, i) => (
          <div
            key={s.id}
            data-slide
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${speakers.length}`}
            className="flex shrink-0 basis-[calc((100%-1rem)/2)] snap-start sm:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-3rem)/4)]"
          >
            <SpeakerCard s={s} i={i} className="w-full" />
          </div>
        ))}
      </div>
      <button type="button" className={cn(arrow, "left-0")} style={top} onClick={() => go(-1)} disabled={edge.start} aria-label="Palestrantes anteriores">
        <Seta variant="trem" count={1} size="2.5rem" className="rotate-180" />
      </button>
      <button type="button" className={cn(arrow, "right-0")} style={top} onClick={() => go(1)} disabled={edge.end} aria-label="Próximos palestrantes">
        <Seta variant="trem" count={1} size="2.5rem" />
      </button>
    </section>
  );
  return fundo ? <div className={cn("ss-palco-bg ss-surface-dark px-ss-gutter py-10 sm:py-14", className)}>{carousel}</div> : carousel;
}
