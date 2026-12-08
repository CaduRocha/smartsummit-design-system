"use client";

/**
 * 17 · Motion Gallery → bancada do Motion System (Fase 1).
 * Valida tokens, presets e níveis antes de reconstruir os componentes.
 */
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import {
  ambientFloat,
  Button,
  cinematicTransition,
  Container,
  gsap,
  horizontalStory,
  parallaxLayer,
  revealMask,
  revealUp,
  SectionHeading,
  splitText,
  staggerGrid,
  Surface,
  territorios,
  useGSAP,
  useMagnetic,
  useMotionSettings,
  usePreset,
  useSpotlight,
} from "@/components/ds";
import { ambient, duration, ease, type DurationToken, type EaseToken } from "@/components/ds/motion/tokens";

const durKeys = Object.keys(duration) as DurationToken[];
const easeKeys = Object.keys(ease) as EaseToken[];

/* ------------------------------------------------------------ peças da bancada */
function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <label className="flex flex-col gap-1 text-ss-caption text-[var(--ss-fg-muted)]">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="ss-focus border border-[var(--ss-line)] bg-transparent px-2 py-1.5 text-ss-small text-[var(--ss-fg)] [&>option]:text-ss-navy"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Range({ label, value, min, max, step, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <label className="flex flex-col gap-1 text-ss-caption text-[var(--ss-fg-muted)]">
      {label}: <b className="text-[var(--ss-fg)]">{value}{unit}</b>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="ss-focus accent-[var(--color-ss-green)]" />
    </label>
  );
}

function Bench({
  code,
  title,
  desc,
  controls,
  snippet,
  onReplay,
  children,
  stage = "dark",
  className,
}: {
  code: string;
  title: string;
  desc: string;
  controls?: ReactNode;
  snippet: string;
  onReplay?: () => void;
  children: ReactNode;
  stage?: "dark" | "purple" | "light";
  className?: string;
}) {
  return (
    <article className={cn("flex flex-col border border-[var(--ss-line)] bg-ss-navy", className)}>
      <header className="flex items-start justify-between gap-4 p-5 pb-3">
        <div>
          <p className="font-mono text-ss-caption text-ss-green">{code}</p>
          <h3 className="text-ss-h3">{title}</h3>
          <p className="mt-1 text-ss-small text-[var(--ss-fg-muted)]">{desc}</p>
        </div>
        {onReplay ? (
          <Button size="sm" variant="outline" onClick={onReplay}>
            Repetir
          </Button>
        ) : null}
      </header>
      <div
        className={cn(
          "relative mx-5 grid min-h-56 place-items-center overflow-hidden",
          stage === "dark" && "ss-surface-dark bg-ss-navy-raised",
          stage === "purple" && "ss-surface-purple bg-ss-purple",
          stage === "light" && "ss-surface-light bg-ss-white text-ss-navy",
        )}
      >
        {children}
      </div>
      {controls ? <div className="grid grid-cols-2 gap-3 p-5 pb-0 sm:grid-cols-3">{controls}</div> : null}
      <pre tabIndex={0} aria-label={`Código do preset ${code}`} className="ss-focus m-5 overflow-x-auto border border-[var(--ss-line)] bg-ss-navy-deep p-3 text-ss-caption text-ss-white/80">
        <code>{snippet}</code>
      </pre>
    </article>
  );
}

/* ------------------------------------------------------------------ tokens */
function DurationTokens() {
  const root = useRef<HTMLDivElement>(null);
  const { level } = useMotionSettings();
  const [k, setK] = useState(0);
  useGSAP(
    () => {
      if (level === "reduced") return;
      gsap.fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: (i, el) => Number((el as HTMLElement).dataset.bar), scrollTrigger: k ? undefined : { trigger: root.current, start: "top 80%" } });
    },
    { scope: root, dependencies: [k, level], revertOnUpdate: true },
  );
  return (
    <div ref={root} className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-ss-h3">Duração</h3>
        <Button size="sm" variant="outline" onClick={() => setK((v) => v + 1)}>
          Rodar
        </Button>
      </div>
      {durKeys.map((d) => (
        <div key={d} className="grid grid-cols-[7rem_4rem_1fr] items-center gap-3 text-ss-small">
          <code className="font-semibold">{d}</code>
          <span className="tabular-nums text-[var(--ss-fg-muted)]">{Math.round(duration[d] * 1000)}ms</span>
          <span className="h-2 bg-ss-white/10">
            <span data-bar={duration[d]} className="block h-full origin-left bg-ss-green" />
          </span>
        </div>
      ))}
      <div className="grid grid-cols-[7rem_4rem_1fr] items-center gap-3 text-ss-small">
        <code className="font-semibold">ambient</code>
        <span className="tabular-nums text-[var(--ss-fg-muted)]">
          {ambient.min}–{ambient.max}s
        </span>
        <span className="text-ss-caption text-[var(--ss-fg-muted)]">loops lentos de fundo; pausam fora da tela</span>
      </div>
    </div>
  );
}

function curvePath(name: string) {
  const f = gsap.parseEase(name);
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${(t * 100).toFixed(1)},${(100 - f(t) * 100).toFixed(1)}`;
  });
  return `M${pts.join(" L")}`;
}

function EaseTokens() {
  const root = useRef<HTMLDivElement>(null);
  const { level } = useMotionSettings();
  const [k, setK] = useState(0);
  useGSAP(
    () => {
      if (level === "reduced") return;
      easeKeys.forEach((e) =>
        gsap.fromTo(`[data-dot="${e}"]`, { left: "0%" }, { left: "100%", duration: duration.cinematic, ease: ease[e].gsap, delay: 0.2, scrollTrigger: k ? undefined : { trigger: root.current, start: "top 80%" } }),
      );
    },
    { scope: root, dependencies: [k, level], revertOnUpdate: true },
  );
  return (
    <div ref={root} className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-ss-h3">Curvas</h3>
        <Button size="sm" variant="outline" onClick={() => setK((v) => v + 1)}>
          Rodar
        </Button>
      </div>
      {easeKeys.map((e) => (
        <div key={e} className="grid grid-cols-[3rem_1fr] items-center gap-4">
          <svg viewBox="-4 -4 108 108" className="size-12 overflow-visible" aria-hidden>
            <path d="M0,100 L100,100 M0,100 L0,0" className="stroke-ss-white/20" fill="none" strokeWidth="2" />
            <path d={curvePath(ease[e].gsap)} className="stroke-ss-green" fill="none" strokeWidth="4" />
          </svg>
          <div className="flex flex-col gap-1.5">
            <p className="text-ss-small">
              <code className="font-semibold">{e}</code> <span className="text-ss-caption text-[var(--ss-fg-muted)]">· GSAP {ease[e].gsap} · CSS {ease[e].css}</span>
            </p>
            <span className="relative h-2 bg-ss-white/10">
              <span data-dot={e} className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ss-green" style={{ left: "100%" }} />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------- presets */
function RevealUpBench() {
  const [d, setD] = useState<DurationToken>("dramatic");
  const [e, setE] = useState<EaseToken>("outExpo");
  const [dist, setDist] = useState<"md" | "lg" | "xl">("lg");
  const [blur, setBlur] = useState(true);
  const r = usePreset(revealUp, { duration: d, ease: e, distance: dist, blur });
  return (
    <Bench
      code="reveal-up"
      title="Subida com foco"
      desc="Sobe, ganha nitidez e aparece. O preset base de entrada."
      onReplay={r.replay}
      snippet={`usePreset(revealUp, { distance: "${dist}", duration: "${d}", ease: "${e}", blur: ${blur} })`}
      controls={
        <>
          <Select label="duration" value={d} options={durKeys} onChange={setD} />
          <Select label="ease" value={e} options={easeKeys} onChange={setE} />
          <Select label="distance" value={dist} options={["md", "lg", "xl"] as const} onChange={setDist} />
          <label className="flex items-center gap-2 text-ss-caption">
            <input type="checkbox" checked={blur} onChange={(ev) => setBlur(ev.target.checked)} className="accent-[var(--color-ss-green)]" /> blur (só full)
          </label>
        </>
      }
    >
      <p {...r.bind} className="px-6 text-center text-ss-h2">
        Conectando <b className="text-ss-green">Mercados.</b>
      </p>
    </Bench>
  );
}

function RevealMaskBench() {
  const [dir, setDir] = useState<"up" | "down" | "left" | "right">("up");
  const [d, setD] = useState<DurationToken>("cinematic");
  const [e, setE] = useState<EaseToken>("inOut");
  const r = usePreset(revealMask, { direction: dir, duration: d, ease: e });
  return (
    <Bench
      code="reveal-mask"
      title="Revelação por máscara"
      desc="Recorte que abre a imagem, com leve zoom de dentro (zoom só em full)."
      onReplay={r.replay}
      snippet={`usePreset(revealMask, { direction: "${dir}", duration: "${d}", ease: "${e}" })`}
      controls={
        <>
          <Select label="direction" value={dir} options={["up", "down", "left", "right"] as const} onChange={setDir} />
          <Select label="duration" value={d} options={durKeys} onChange={setD} />
          <Select label="ease" value={e} options={easeKeys} onChange={setE} />
        </>
      }
    >
      <div {...r.bind} className="absolute inset-0 overflow-hidden">
        <Image src={asset(media.auditorio)} alt="Auditório do Smart Summit lotado" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
      </div>
    </Bench>
  );
}

function SplitTextBench() {
  const [by, setBy] = useState<"lines" | "words" | "chars">("lines");
  const [d, setD] = useState<DurationToken>("cinematic");
  const [e, setE] = useState<EaseToken>("outExpo");
  const r = usePreset(splitText, { by, duration: d, ease: e });
  return (
    <Bench
      code="split-text"
      title="Tipografia cinemática"
      desc="Linhas, palavras ou letras saem de máscaras (GSAP SplitText, acessível). Em lite, letras viram palavras."
      onReplay={r.replay}
      snippet={`usePreset(splitText, { by: "${by}", duration: "${d}", ease: "${e}" })`}
      controls={
        <>
          <Select label="by" value={by} options={["lines", "words", "chars"] as const} onChange={setBy} />
          <Select label="duration" value={d} options={durKeys} onChange={setD} />
          <Select label="ease" value={e} options={easeKeys} onChange={setE} />
        </>
      }
    >
      <h4 key={by} {...r.bind} className="max-w-[18ch] px-6 text-center text-ss-h1">
        Movimentando o futuro dos negócios.
      </h4>
    </Bench>
  );
}

const tileTone = (i: number) => (i % 7 === 3 ? "bg-ss-green" : i % 3 === 0 ? "bg-ss-purple" : "bg-ss-white/10");
function StaggerGridBench() {
  const [from, setFrom] = useState<"start" | "center" | "edges" | "random">("center");
  const [each, setEach] = useState(0.05);
  const r = usePreset(staggerGrid, { from, each });
  return (
    <Bench
      code="stagger-grid"
      title="Cascata em grade"
      desc="Itens entram a partir de um ponto da grade. Usado por ScrollReveal."
      onReplay={r.replay}
      snippet={`usePreset(staggerGrid, { from: "${from}", each: ${each} })`}
      controls={
        <>
          <Select label="from" value={from} options={["start", "center", "edges", "random"] as const} onChange={setFrom} />
          <Range label="each" value={each} min={0.02} max={0.15} step={0.01} unit="s" onChange={setEach} />
        </>
      }
    >
      <div {...r.bind} className="grid w-full grid-cols-6 gap-1.5 p-5">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className={cn("aspect-square", tileTone(i))} />
        ))}
      </div>
    </Bench>
  );
}

function ParallaxBench() {
  const [speed, setSpeed] = useState(0.25);
  const back = usePreset(parallaxLayer, { speed: speed * 0.4 });
  const mid = usePreset(parallaxLayer, { speed });
  const front = usePreset(parallaxLayer, { speed: speed * 1.8 });
  return (
    <Bench
      code="parallax-layer"
      title="Camadas em profundidade"
      desc="Cada camada anda numa velocidade com a rolagem. Role a página para ver. Em lite, metade do deslocamento."
      snippet={`usePreset(parallaxLayer, { speed: ${speed} }) // fundo ×0.4, frente ×1.8`}
      controls={<Range label="speed" value={speed} min={0.05} max={0.5} step={0.05} onChange={setSpeed} />}
    >
      <div className="absolute inset-0">
        <div {...back.bind} className="absolute inset-x-0 top-1/4 opacity-20">
          <Image src={asset(elements.patternLivreV1)} alt="" width={812} height={271} className="w-full" />
        </div>
        <div {...mid.bind} className="absolute inset-0 grid place-items-center">
          <Image src={asset(elements.elemento3d)} alt="" width={919} height={864} className="w-40 [filter:var(--ss-depth-filter)]" />
        </div>
        <div {...front.bind} className="absolute bottom-6 left-6">
          <p className="text-ss-h2 font-semibold">
            10 <span className="font-light">anos</span>
          </p>
        </div>
      </div>
    </Bench>
  );
}

function MagneticBench() {
  const [strength, setStrength] = useState(0.3);
  const mag = useMagnetic<HTMLDivElement>({ strength });
  return (
    <Bench
      code="magnetic-hover"
      title="Atração magnética"
      desc="O botão segue o cursor com mola curta. Só em full com ponteiro fino; no toque fica parado."
      snippet={`const mag = useMagnetic({ strength: ${strength} })\n<motion.div ref={mag.ref} style={mag.style}>…`}
      controls={<Range label="strength" value={strength} min={0.1} max={0.6} step={0.05} onChange={setStrength} />}
    >
      <motion.div ref={mag.ref} style={mag.style} className="p-6">
        <Button variant="primary" size="lg" arrow>
          Garanta seu ingresso
        </Button>
      </motion.div>
    </Bench>
  );
}

function SpotlightBench() {
  const spot = useSpotlight();
  return (
    <Bench
      code="spotlight-follow"
      title="Luz que segue o cursor"
      desc="Luz branca suave sob o ponteiro, sem re-render (CSS vars). No toque, fica centralizada."
      snippet={`const spot = useSpotlight()\n<div ref={spot.ref} className="ss-spotlight">…`}
    >
      <div ref={spot.ref} tabIndex={0} className="ss-spotlight ss-focus absolute inset-4 grid place-items-center border border-[var(--ss-line)] p-6 text-center">
        <p className="text-ss-lead">
          Passe o cursor ou foque com <b>Tab</b>
        </p>
      </div>
    </Bench>
  );
}

const slides = [
  { k: "Edição comemorativa", v: "10 anos" },
  { k: "Datas", v: "4 e 5 de março de 2027" },
  { k: "Local", v: "ExpoRio, Rio de Janeiro" },
];
function TransitionBench() {
  const [variant, setVariant] = useState<"curtain" | "zoom">("curtain");
  const [i, setI] = useState(0);
  const busy = useRef(false);
  const r = usePreset(cinematicTransition, { variant, onMid: () => setI((v) => (v + 1) % slides.length) }, { on: "manual" });
  const next = () => {
    if (busy.current || !r.timeline.current) {
      if (!r.timeline.current) setI((v) => (v + 1) % slides.length);
      return;
    }
    busy.current = true;
    r.timeline.current.eventCallback("onComplete", () => (busy.current = false));
    r.play();
  };
  return (
    <Bench
      code="cinematic-transition"
      title="Transição cinematográfica"
      desc="Cortina com os painéis da marca ou zoom com foco. O conteúdo troca no meio da transição."
      snippet={`const t = usePreset(cinematicTransition, { variant: "${variant}", onMid: trocar }, { on: "manual" })\nt.play()`}
      controls={
        <>
          <Select label="variant" value={variant} options={["curtain", "zoom"] as const} onChange={setVariant} />
          <div className="flex items-end">
            <Button size="sm" variant="primary" onClick={next}>
              Próximo
            </Button>
          </div>
        </>
      }
    >
      <div {...r.bind} className="absolute inset-0 grid place-items-center p-6 text-center" aria-live="polite">
        <div>
          <p className="text-ss-small text-ss-green">{slides[i].k}</p>
          <p className="text-ss-h2 font-semibold">{slides[i].v}</p>
        </div>
      </div>
    </Bench>
  );
}

function AmbientBench() {
  const [d, setD] = useState(12);
  const [amp, setAmp] = useState<"sm" | "md" | "lg">("md");
  const r = usePreset(ambientFloat, { duration: d, amplitude: amp });
  return (
    <Bench
      code="ambient-float"
      title="Flutuação ambiente"
      desc="Loop lento (8–20 s) para fundos. Pausa fora da tela e no botão Motion → Pausar."
      stage="purple"
      snippet={`usePreset(ambientFloat, { duration: ${d}, amplitude: "${amp}" })`}
      controls={
        <>
          <Range label="duration" value={d} min={ambient.min} max={ambient.max} step={1} unit="s" onChange={setD} />
          <Select label="amplitude" value={amp} options={["sm", "md", "lg"] as const} onChange={setAmp} />
        </>
      }
    >
      <div {...r.bind}>
        <Image src={asset(elements.alvoV2)} alt="" width={271} height={271} className="w-28" />
      </div>
    </Bench>
  );
}

function HorizontalBench() {
  const r = usePreset(horizontalStory, { offset: 66 });
  const { level } = useMotionSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-ss-caption text-ss-green">horizontal-story</p>
          <h3 className="text-ss-h3">Narrativa horizontal</h3>
          <p className="mt-1 max-w-2xl text-ss-small text-[var(--ss-fg-muted)]">
            Em full, a seção fixa e a rolagem vertical move o trilho na horizontal (encaixe por painel opcional com snap: true). Em lite e reduzido, vira um trilho nativo com
            snap (arraste ou role na horizontal). Nível atual: <b className="text-ss-green">{level}</b>.
          </p>
        </div>
        <code className="border border-[var(--ss-line)] bg-ss-navy-deep px-3 py-2 text-ss-caption text-ss-white/80">usePreset(horizontalStory, {"{ offset: 66, scrub: 0.8, snap: false }"})</code>
      </div>
      <div {...r.bind} className="ss-surface-dark relative h-[calc(100dvh-66px)] min-h-[480px] bg-ss-navy [&:not([data-hs-native])]:overflow-hidden">
        <div data-hs-track className="flex h-full w-max">
          {territorios.map((t) => (
            <article key={t.id} className="relative flex h-full w-[min(80vw,52rem)] shrink-0 flex-col justify-end gap-4 border-r border-[var(--ss-line)] p-8 sm:p-12">
              <span aria-hidden className="absolute right-8 top-6 text-[clamp(6rem,14vw,12rem)] font-semibold leading-none text-ss-white/[0.06]">
                {t.n}
              </span>
              <p className="text-ss-small text-ss-green">Território {t.n}</p>
              <h4 className="max-w-[16ch] text-ss-display">{t.title}</h4>
              <p className="max-w-xl text-ss-lead text-[var(--ss-fg-muted)]">{t.p1}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- seção */
const arch = [
  ["MotionProvider", "motion/MotionProvider.tsx", "Nível (full, lite, reduced), pausa global e Lenis opcional. Publica <html data-ss-motion>."],
  ["MotionTokens", "motion/tokens.ts", "Durações, curvas, distâncias, cascatas e molas. Espelhados no CSS."],
  ["MotionPresets", "motion/presets.ts", "10 receitas parametrizáveis: 8 GSAP + 2 de interação."],
  ["MotionHooks", "motion/hooks.ts", "usePreset (montar, rolar ou manual, com replay), useMagnetic, useSpotlight."],
  ["MotionAccessibility", "MotionBoot + CSS", "Estado inicial antes da 1ª pintura, reduced sem flash, pausa de CSS e vídeo."],
  ["MotionControls", "motion/MotionControls.tsx", "Painel flutuante: simular nível, pausar tudo, rolagem suave."],
] as const;

const matrix = [
  ["reveal-up", "sobe 48px + blur", "sobe 24px, sem blur", "visível"],
  ["reveal-mask", "máscara + zoom", "só máscara", "visível"],
  ["split-text", "letras, palavras ou linhas", "letras → palavras", "visível"],
  ["stagger-grid", "cascata 48px", "cascata 24px", "visível"],
  ["parallax-layer", "deslocamento total", "metade", "parado"],
  ["ambient-float", "amplitude total", "metade", "parado"],
  ["horizontal-story", "pin + scrub + snap", "trilho nativo", "trilho nativo"],
  ["cinematic-transition", "cortina ou zoom", "cortina ou zoom", "troca direta"],
  ["magnetic-hover", "ativo", "desligado", "desligado"],
  ["spotlight-follow", "segue o cursor", "fixo no centro (toque)", "desligado"],
] as const;

import { CenaCinematica } from "./CenaCinematica";

export function MotionGallery() {
  return (
    <Surface id="motion-gallery" tone="dark">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="motion-gallery-h"
          eyebrow="Experiência"
          title="Motion **System.**"
          description="Uma arquitetura, um conjunto de tokens e dez presets reutilizáveis. GSAP cuida de timeline e rolagem; Motion for React, de interação; CSS, de microinterações. Nenhum elemento é animado por duas bibliotecas ao mesmo tempo."
        />

        <CenaCinematica />

        <div className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-2 lg:grid-cols-3">
          {arch.map(([n, f, d]) => (
            <div key={n} className="flex flex-col gap-1 bg-ss-navy p-5">
              <p className="text-ss-small font-semibold">{n}</p>
              <code className="text-ss-caption text-ss-green">{f}</code>
              <p className="text-ss-small text-[var(--ss-fg-muted)]">{d}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-10 border border-[var(--ss-line)] p-6 sm:p-8 lg:grid-cols-2">
          <DurationTokens />
          <EaseTokens />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <SplitTextBench />
          <RevealUpBench />
          <RevealMaskBench />
          <StaggerGridBench />
          <ParallaxBench />
          <AmbientBench />
          <TransitionBench />
          <MagneticBench />
          <SpotlightBench />
          <div className="flex flex-col gap-3 border border-[var(--ss-line)] bg-ss-navy p-5">
            <h3 className="text-ss-h3">Níveis de movimento</h3>
            <p className="text-ss-small text-[var(--ss-fg-muted)]">O que cada preset faz em cada nível. Teste pelo botão Motion no canto da tela.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-ss-caption">
                <thead className="text-[var(--ss-fg-muted)]">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Preset</th>
                    <th className="py-2 pr-3 font-semibold">Full</th>
                    <th className="py-2 pr-3 font-semibold">Lite</th>
                    <th className="py-2 font-semibold">Reduzido</th>
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((r) => (
                    <tr key={r[0]} className="border-t border-[var(--ss-line)]">
                      <td className="py-2 pr-3 font-mono text-ss-green">{r[0]}</td>
                      <td className="py-2 pr-3">{r[1]}</td>
                      <td className="py-2 pr-3">{r[2]}</td>
                      <td className="py-2">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
      <div className="mt-ss-stack">
        <Container>
          <HorizontalBench />
        </Container>
      </div>
    </Surface>
  );
}
