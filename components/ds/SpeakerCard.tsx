"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { asset, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";

/**
 * SpeakerCard (vidro): recorte saindo acima do card, P&B que ganha cor no hover/foco,
 * nome vazado ao fundo, plaquinha de vidro com nome, cargo e compartilhar.
 * Estilos complementares (.t6-*) em app/motion-lab/_lab/lab-extras.css.
 * Renderize <SpeakerCardDefs /> uma vez na página (filtro que limpa a borda do recorte).
 */
const ease = m.ease.out;

export type SpeakerSample = { id: string; first: string; last: string; role: string; src: string; w: number; h: number };

/** Fotos de referência enviadas; cargos ilustrativos até a confirmação. */
export const speakerSamples: SpeakerSample[] = [
  { id: "daniel", first: "Daniel", last: "Paiva", role: "Cargo · Empresa", src: media.refDaniel, w: 370, h: 578 },
  { id: "felipe", first: "Felipe", last: "Seligman", role: "Cargo · Empresa", src: media.refFelipe, w: 590, h: 585 },
  { id: "marcelo", first: "Marcelo", last: "Serrado", role: "Cargo · Empresa", src: media.refMarcelo, w: 729, h: 583 },
  { id: "andre", first: "André", last: "Pivetti", role: "Cargo · Empresa", src: media.refAndre, w: 405, h: 597 },
  { id: "ref2", first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", src: media.refRecorte2, w: 796, h: 1100 },
];

export const glass =
  "border border-white/15 bg-[color-mix(in_oklab,white_7%,transparent)] backdrop-blur-xl [box-shadow:inset_0_1px_0_color-mix(in_oklab,white_25%,transparent)]";

export function SpeakerCardDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="t6-clean" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius="1.4" result="e" />
        <feGaussianBlur in="e" stdDeviation="0.7" result="b" />
        <feComposite in="SourceGraphic" in2="b" operator="in" />
      </filter>
    </svg>
  );
}

export function SpeakerCard({ s, i = 0 }: { s: SpeakerSample; i?: number }) {
  const [h, setH] = useState(false);
  const [copied, setCopied] = useState(false);
  const reduceRaw = useIsReduced();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && !!reduceRaw;
  const share = async (ev: React.MouseEvent) => {
    ev.stopPropagation();
    const title = `${s.first} ${s.last} no Smart Summit 2027`;
    const url = location.href.split("#")[0] + "#t6";
    try {
      if (navigator.share) {
        await navigator.share({ title, text: title, url });
        return;
      }
    } catch (er) {
      if (er && (er as Error).name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(`${title} · ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <motion.article
      tabIndex={0}
      aria-label={`${s.first} ${s.last}, ${s.role}`}
      onPointerEnter={() => setH(true)}
      onPointerLeave={() => setH(false)}
      onFocus={() => setH(true)}
      onBlur={() => setH(false)}
      className={cn("ss-focus group relative pt-[24%] t6-card", h && "is-hover")}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
      transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.09 }}
    >
      <div className={cn("relative aspect-[4/5] w-full rounded-ss-sm", glass)}>
        {/* nome grande vazado ao fundo */}
        <div aria-hidden className="absolute inset-0 overflow-hidden rounded-ss-sm">
          <motion.div
            className="t6-ghost absolute left-4 top-4 flex flex-col leading-[0.9]"
            animate={reduce ? undefined : { x: h ? -10 : 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="text-[clamp(3rem,7vw,5.5rem)] font-semibold text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,white_45%,transparent)]">
              {s.first}
            </span>
            <span className="text-[clamp(3rem,7vw,5.5rem)] font-semibold text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--color-ss-green)_70%,transparent)]">
              {s.last}
            </span>
          </motion.div>
        </div>
        {/* recorte: sai acima do card, P&B → cor */}
        <div className="t6-clip absolute inset-0 [clip-path:inset(-50%_0_0_0)]">
          <motion.div
            className="absolute inset-x-0 bottom-0 flex h-[112%] items-end justify-center"
            style={{ transformOrigin: "50% 100%" }}
            animate={reduce ? undefined : { scale: h ? 1.16 : 1, y: h ? -6 : 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          >
            <Image
              src={asset(s.src)}
              alt=""
              width={s.w}
              height={s.h}
              sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw"
              draggable={false}
              className={cn(
                "t6-photo pointer-events-none h-full w-auto max-w-none select-none transition-[filter] duration-700",
                h ? "[filter:grayscale(0)_var(--ss-cutout-filter)]" : "[filter:grayscale(1)_contrast(1.05)_var(--ss-cutout-filter)]",
              )}
            />
          </motion.div>
        </div>
        {/* plaquinha de vidro com compartilhar */}
        <div className={cn("t6-plate absolute inset-x-3 bottom-3 z-10 rounded-ss-sm px-4 py-3 text-ss-white", glass, "bg-[color-mix(in_oklab,var(--color-ss-navy)_55%,transparent)]")}>
          <div className="t6-plate-txt">
            <p className="text-ss-h3">
              <b>{s.first}</b> {s.last}
            </p>
            <p className="text-ss-caption text-white/75">{s.role}</p>
          </div>
          <button type="button" className="ss-focus t6-share" onClick={share} aria-label={`Compartilhar ${s.first} ${s.last}`} title="Compartilhar palestrante">
            <svg viewBox="0 0 24 24" aria-hidden>
              <circle cx="18" cy="5" r="2.6" />
              <circle cx="6" cy="12" r="2.6" />
              <circle cx="18" cy="19" r="2.6" />
              <path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4" />
            </svg>
            <span className={copied ? "t6-share-tip is-on" : "t6-share-tip"} role="status">
              {copied ? "Link copiado" : ""}
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

