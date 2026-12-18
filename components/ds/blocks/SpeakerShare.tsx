"use client";

/**
 * SpeakerShare — artes de "Palestrante confirmado" para redes sociais, com nome, cargo e foto dinâmicos.
 * Formatos no tamanho real (1080 px de largura), escalados para caber no container:
 *   feed    1080 × 1080
 *   retrato 1080 × 1350
 *   story   1080 × 1920
 * Grade de blocos de ~155 px com os elementos oficiais (pattern, Seta, Alvo, selo 10 anos) e a foto
 * em "L" (o bloco da Seta morde o canto inferior direito). Logo: arquivo oficial, sem recolorir.
 */
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { asset, elements, logos } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";

export type SpeakerShareFormato = "feed" | "retrato" | "story";

type Kind = "purple" | "ten" | "seta" | "setaRoxo" | "pattern1" | "pattern2" | "alvo" | "alvoGrad" | "labelV" | "labelH" | "date";
type Tile = [Kind, number, number, number, number]; // tipo, x, y, w, h

type Layout = {
  h: number;
  tiles: Tile[];
  photo: { x: number; y: number; w: number; h: number; notch: number }; // notch = lado do bloco que morde o canto
  name: { x: number; y: number };
  logo: { x: number; y: number };
  topGradient?: number;
};

const FEED: Layout = {
  h: 1080,
  tiles: [
    ["labelV", 0, 0, 157, 616],
    ["ten", 925, 157, 155, 155],
    ["purple", 925, 312, 155, 304],
    ["seta", 770, 461, 155, 155],
    ["pattern1", 925, 616, 155, 155],
    ["pattern2", 0, 771, 155, 154],
    ["date", 767, 771, 313, 154],
    ["alvoGrad", 612, 925, 155, 155],
  ],
  photo: { x: 157, y: 0, w: 768, h: 616, notch: 155 },
  name: { x: 222, y: 660 },
  logo: { x: 92, y: 968 },
};

const retrato = (dy: number): Omit<Layout, "h"> => ({
  tiles: [
    ["alvo", 0, dy, 157, 155],
    ["labelH", 157, dy, 613, 155],
    ["pattern1", 770, dy, 155, 155],
    ["purple", 0, dy + 155, 157, 157],
    ["pattern2", 0, dy + 312, 157, 574],
    ["setaRoxo", 925, dy + 155, 155, 157],
    ["ten", 925, dy + 467, 155, 155],
    ["purple", 925, dy + 622, 155, 264],
    ["seta", 770, dy + 731, 155, 155],
    ["pattern1", 925, dy + 886, 155, 154],
    ["pattern2", 0, dy + 1040, 155, 155],
    ["date", 767, dy + 1040, 313, 155],
    ["alvoGrad", 612, dy + 1195, 155, 155],
  ],
  photo: { x: 157, y: dy + 155, w: 768, h: 731, notch: 155 },
  name: { x: 222, y: dy + 930 },
  logo: { x: 92, y: dy + 1238 },
});

const LAYOUTS: Record<SpeakerShareFormato, Layout> = {
  feed: FEED,
  retrato: { h: 1350, ...retrato(0) },
  story: { h: 1920, topGradient: 315, ...retrato(315) },
};

export const speakerShareSizes: Record<SpeakerShareFormato, string> = {
  feed: "1080 × 1080",
  retrato: "1080 × 1350",
  story: "1080 × 1920",
};

const tealToNavy = "linear-gradient(100deg, var(--color-ss-green) 0%, color-mix(in oklab, var(--color-ss-green) 45%, #1d3f7d) 45%, var(--color-ss-navy) 100%)";

function TileView({ t, label, date }: { t: Tile; label: ReactNode; date: { dias: string; mes: string } }) {
  const [kind, x, y, w, h] = t;
  const box: CSSProperties = { left: x, top: y, width: w, height: h };
  const img = (src: string, repeat = false): CSSProperties => ({
    ...box,
    backgroundImage: `url(${asset(src)})`,
    backgroundSize: repeat ? "155px 155px" : "cover",
    backgroundRepeat: repeat ? "repeat-y" : "no-repeat",
  });
  switch (kind) {
    case "purple":
      return <div className="absolute bg-ss-purple" style={box} />;
    case "ten":
      return (
        <div className="absolute flex flex-col items-center justify-center bg-ss-green leading-[0.85]" style={box}>
          <b className="text-[96px] font-bold tracking-[-0.04em] text-ss-navy">10</b>
          <b className="text-[36px] font-bold text-ss-white">ANOS</b>
        </div>
      );
    case "seta":
      return <div className="absolute" style={img(elements.setaNavy)} />;
    case "setaRoxo":
      return <div className="absolute" style={img(elements.setaRoxo)} />;
    case "pattern1":
      return <div className="absolute" style={img(elements.patternBoxV1, true)} />;
    case "pattern2":
      return <div className="absolute" style={img(elements.patternBoxV2, true)} />;
    case "alvo":
      return <div className="absolute" style={img(elements.alvoV1)} />;
    case "alvoGrad":
      return <div className="absolute" style={img(elements.alvoV2)} />;
    case "labelV":
      return (
        <div
          className="absolute flex items-center justify-center"
          style={{ ...box, background: "linear-gradient(180deg, color-mix(in oklab, var(--color-ss-green) 55%, #2f5f9e) 0%, color-mix(in oklab, var(--color-ss-navy) 70%, #1d4f86) 100%)" }}
        >
          <p className="whitespace-nowrap text-[32px] tracking-[0.08em] text-ss-white [transform:rotate(-90deg)]">{label}</p>
        </div>
      );
    case "labelH":
      return (
        <div className="absolute flex items-center pl-[63px]" style={{ ...box, background: tealToNavy }}>
          <p className="whitespace-nowrap text-[32px] tracking-[0.08em] text-ss-white">{label}</p>
        </div>
      );
    case "date":
      return (
        <div className="absolute flex flex-col items-center justify-center bg-ss-purple leading-[1.05]" style={box}>
          <b className="text-[42px] font-semibold text-ss-white">{date.dias}</b>
          <span className="text-[38px] text-ss-green">{date.mes}</span>
        </div>
      );
  }
}

/** Arte no tamanho real (1080 px). Use <SpeakerShare /> para a versão escalada ao container. */
export function SpeakerShareArt({
  formato,
  nome,
  cargo,
  foto,
  dias = "04 e 05",
  mes = "de março",
}: {
  formato: SpeakerShareFormato;
  nome: string;
  cargo: string;
  foto: { src: string; w: number; h: number };
  dias?: string;
  mes?: string;
}) {
  const L = LAYOUTS[formato];
  const { x, y, w, h, notch } = L.photo;
  const label = (
    <>
      Palestrante <b className="font-semibold">confirmado</b>
    </>
  );
  const logo = logos["horizontal-dark"];
  return (
    <div className="relative overflow-hidden bg-ss-navy font-[inherit] text-ss-white" style={{ width: 1080, height: L.h }}>
      {L.topGradient ? <div className="absolute inset-x-0 top-0" style={{ height: L.topGradient, background: tealToNavy.replace("100deg", "160deg") }} /> : null}

      {/* foto em L: o bloco da Seta morde o canto inferior direito */}
      <div
        className="absolute bg-white"
        style={{ left: x, top: y, width: w, height: h, clipPath: `polygon(0 0,100% 0,100% ${h - notch}px,${w - notch}px ${h - notch}px,${w - notch}px 100%,0 100%)` }}
      >
        <Image src={asset(foto.src)} alt="" width={foto.w} height={foto.h} sizes="1080px" className="size-full object-cover object-top" draggable={false} />
      </div>

      {L.tiles.map((t, k) => (
        <TileView key={k} t={t} label={label} date={{ dias, mes }} />
      ))}

      <div className="absolute" style={{ left: L.name.x, top: L.name.y, width: 545 }}>
        <p className="line-clamp-2 text-[54px] leading-[1.05] tracking-[0.01em] text-ss-white">{nome}</p>
        <p className="mt-[26px] line-clamp-3 whitespace-pre-line text-[28px] leading-[1.08] tracking-[0.02em] text-ss-green">{cargo}</p>
      </div>

      <Image
        src={asset(logo.src)}
        alt="Smart Summit 2027 — 10 anos"
        width={logo.w}
        height={logo.h}
        sizes="440px"
        className="absolute h-auto"
        style={{ left: L.logo.x, top: L.logo.y, width: 440 }}
        draggable={false}
      />
    </div>
  );
}

/** Arte escalada para a largura do container (mantém a proporção do formato). */
export function SpeakerShare({ className, ...p }: Parameters<typeof SpeakerShareArt>[0] & { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1080));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const h = LAYOUTS[p.formato].h;
  return (
    <div ref={box} className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: `1080 / ${h}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}>
        <SpeakerShareArt {...p} />
      </div>
    </div>
  );
}
