"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Button } from "@/components/ds";
import { Experience, useClientReducedMotion } from "./Frame";
import { Portrait } from "./Portrait";

const ease = m.ease.out;

/** Fotos de referência enviadas para o laboratório. Nomes e cargos ficam como placeholder até a confirmação. */
const refs = [
  { id: "r1", src: media.refRecorte1, w: 405, h: 597, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Top Speaker" },
  { id: "r2", src: media.refRecorte2, w: 796, h: 1100, first: "Nome", last: "Sobrenome", role: "Cargo · Empresa", category: "Palestrante" },
];
type Ref = (typeof refs)[number];

const Note = ({ className }: { className?: string }) => (
  <p className={cn("text-ss-caption text-[var(--ss-fg-muted)]", className)}>Fotos de referência; nomes e cargos entram quando confirmados.</p>
);

function Cutout({ r, className, priority, sizes = "40vw" }: { r: Ref; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <Image
      src={asset(r.src)}
      alt=""
      width={r.w}
      height={r.h}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={cn("pointer-events-none select-none [filter:var(--ss-cutout-filter)]", className)}
    />
  );
}

/* =============================== P1 · Recorte que sai do card =============================== */
function PopCard({ r, tone }: { r: Ref; tone: "purple" | "navy" }) {
  const [h, setH] = useState(false);
  const reduce = useClientReducedMotion();
  return (
    <article
      tabIndex={0}
      aria-label={`${r.first} ${r.last}, ${r.category}`}
      onPointerEnter={() => setH(true)}
      onPointerLeave={() => setH(false)}
      onFocus={() => setH(true)}
      onBlur={() => setH(false)}
      className="ss-focus group relative pt-[26%]"
    >
      <div className={cn("relative aspect-[3/4] w-full", tone === "purple" ? "bg-ss-purple" : "bg-ss-navy-raised")}>
        <motion.div
          aria-hidden
          className="absolute bottom-0 right-0 w-[38%] overflow-hidden"
          animate={{ x: h && !reduce ? -10 : 0, y: h && !reduce ? -10 : 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <Image src={asset(tone === "purple" ? elements.patternBoxV2 : elements.patternBoxV1)} alt="" width={271} height={271} className="w-full" />
        </motion.div>
        <motion.div
          aria-hidden
          className="absolute left-0 top-0 h-full w-1.5 origin-top bg-ss-green"
          animate={{ scaleY: h ? 1 : 0.18 }}
          transition={{ duration: 0.6, ease }}
        />
        <div className="absolute inset-0 [clip-path:inset(-60%_0_0_0)]">
          <motion.div
            className="absolute inset-x-0 bottom-0 flex h-[122%] items-end justify-center"
            style={{ transformOrigin: "50% 100%" }}
            animate={reduce ? undefined : { scale: h ? 1.06 : 1, y: h ? -6 : 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            <Cutout r={r} className="h-full w-auto max-w-none" sizes="(min-width: 768px) 30vw, 80vw" />
          </motion.div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10 bg-ss-navy/92 p-5 backdrop-blur-sm">
        <p className="text-ss-caption text-ss-green">{r.category}</p>
        <p className="text-ss-h3">
          <b>{r.first}</b> {r.last}
        </p>
        <motion.p
          className="overflow-hidden text-ss-caption text-[var(--ss-fg-muted)]"
          initial={false}
          animate={{ height: h ? "auto" : 0, opacity: h ? 1 : 0 }}
          transition={{ duration: 0.35, ease }}
        >
          {r.role}
        </motion.p>
      </div>
    </article>
  );
}

export function P1() {
  return (
    <Experience
      code="P1"
      title="Palestrante que sai do card"
      description="A foto recortada ultrapassa o topo do bloco, como se o palestrante saísse do card. No hover ou foco, ele cresce a partir da base e o card revela cargo e a linha verde."
      tags={["Palestrantes", "Recorte"]}
      replay={false}
    >
      {() => (
        <div className="flex flex-col gap-8 px-ss-gutter py-12">
          <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
            <PopCard r={refs[0]} tone="purple" />
            <PopCard r={refs[1]} tone="navy" />
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}

/** Seta da marca (Seta v.2) animada, com ecos; estilos .ss-navarrow em lab-extras.css. */
function NavArrow({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  const src = asset(elements.setaRoxo);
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

/* =============================== P2 · Palco com nome atrás =============================== */
function P2Stage() {
  const [i, setI] = useState(0);
  const reduce = useClientReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const far = { x: useTransform(sx, (v) => v * -12), y: useTransform(sy, (v) => v * -8) };
  const mid = { x: useTransform(sx, (v) => v * -24), y: useTransform(sy, (v) => v * -10) };
  const near = { x: useTransform(sx, (v) => v * 14), y: useTransform(sy, (v) => v * 6) };
  const top = { x: useTransform(sx, (v) => v * 36), y: useTransform(sy, (v) => v * 22) };
  const r = refs[i];
  const go = (d: number) => setI((v) => (v + d + refs.length) % refs.length);

  return (
    <div
      className="relative min-h-[680px] overflow-hidden"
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
      {/* camada distante: pattern */}
      <motion.div aria-hidden style={far} className="absolute -inset-10 flex items-end opacity-[0.12]">
        <Image src={asset(elements.patternLivreV2)} alt="" width={812} height={271} className="w-full" />
      </motion.div>
      <div aria-hidden className="absolute bottom-0 left-1/2 h-[70%] w-[60%] -translate-x-1/2 rounded-[50%] bg-ss-purple/45 blur-3xl" />

      {/* camada média: nome gigante atrás do palestrante */}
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
            <span className="text-[clamp(4rem,14vw,13rem)] text-transparent [-webkit-text-stroke:2px_var(--color-ss-white)]">{r.last}</span>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* camada próxima: recorte */}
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
            <Cutout r={r} priority className="h-full w-auto max-w-none" sizes="60vw" />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* camada frontal: blocos */}
      <motion.div aria-hidden style={top} className="pointer-events-none absolute bottom-[12%] right-[10%] w-[9%] min-w-14">
        <Image src={asset(elements.setaRoxo)} alt="" width={271} height={271} className="w-full" />
      </motion.div>
      <motion.div aria-hidden style={top} className="pointer-events-none absolute left-[12%] top-[56%] w-[6%] min-w-10">
        <Image src={asset(elements.alvoV2)} alt="" width={271} height={271} className="w-full" />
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
<NavArrow dir="prev" onClick={() => go(-1)} label="Palestrante anterior" />
          <span className="w-12 text-center text-ss-small tabular-nums">
            {i + 1}/{refs.length}
          </span>
<NavArrow dir="next" onClick={() => go(1)} label="Próximo palestrante" />
        </div>
      </div>
    </div>
  );
}

export function P2() {
  return (
    <Experience
      code="P2"
      title="Palco com o nome atrás do palestrante"
      description="Quatro camadas em profundidade: pattern ao fundo, nome gigante, palestrante recortado à frente do nome e blocos da marca no primeiro plano, todas reagindo ao ponteiro. As setas trocam o palestrante."
      tags={["Palestrantes", "Imersivo", "Parallax"]}
      cost="Médio"
      replay={false}
    >
      {() => <P2Stage />}
    </Experience>
  );
}

/* =============================== P3 · Revelação por luz de palco =============================== */
function LightReveal({ r, delay }: { r: Ref; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useClientReducedMotion();
  const p = useMotionValue(-30);
  const mask = useMotionTemplate`linear-gradient(105deg, #000 0%, #000 ${p}%, transparent calc(${p}% + 14%))`;
  const beam = useTransform(p, (v) => `${v + 4}%`);
  const run = () => {
    if (reduce) return p.set(130);
    p.set(-30);
    animate(p, 130, { duration: 1.8, ease: m.ease.inOut, delay });
  };
  useEffect(() => {
    if (seen) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduce]);
  return (
    <div ref={ref} className="flex flex-col gap-4">
      <button
        type="button"
        onClick={run}
        aria-label={`Repetir revelação de ${r.first} ${r.last}`}
        className="ss-focus relative aspect-[4/5] w-full overflow-hidden bg-ss-navy-raised"
      >
        <div aria-hidden className="absolute inset-x-[10%] bottom-0 h-[55%] rounded-t-full bg-ss-purple/35 blur-2xl" />
        <div className="absolute inset-0 flex items-end justify-center">
          <Image src={asset(r.src)} alt="" width={r.w} height={r.h} sizes="40vw" className="h-[94%] w-auto max-w-none opacity-80 brightness-0" />
        </div>
        <motion.div className="absolute inset-0 flex items-end justify-center" style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <Cutout r={r} className="h-[94%] w-auto max-w-none" />
        </motion.div>
        <motion.span
          aria-hidden
          className="absolute -inset-y-10 w-24 -skew-x-[15deg] bg-gradient-to-r from-transparent via-ss-white/25 to-transparent"
          style={{ left: beam }}
        />
      </button>
      <div>
        <p className="text-ss-caption text-ss-green">{r.category}</p>
        <p className="text-ss-h3">
          <b>{r.first}</b> {r.last}
        </p>
      </div>
    </div>
  );
}

export function P3() {
  return (
    <Experience
      code="P3"
      title="Revelação com luz de palco"
      description="O palestrante surge como silhueta e uma faixa de luz atravessa o card revelando a foto em cores, como um canhão de luz. Toca ao entrar na tela; clique para repetir."
      tags={["Palestrantes", "Revelação"]}
      replay={false}
    >
      {() => (
        <div className="flex flex-col gap-8 px-ss-gutter py-12">
          <div className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-8">
            <LightReveal r={refs[0]} delay={0} />
            <LightReveal r={refs[1]} delay={0.35} />
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}

/* =============================== P4 · Palestrantes que sobem do bloco =============================== */
function Riser({ r, i, tone }: { r?: Ref; i: number; tone: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="group flex flex-col gap-3">
      <div className="relative aspect-[3/4] w-full [clip-path:inset(-60%_-20%_0_-20%)]">
        <div className={cn("absolute inset-x-0 bottom-0 h-[72%]", tone)} />
        <motion.div
          className="absolute inset-x-0 bottom-0 flex h-full items-end justify-center"
          initial={{ y: "75%" }}
          animate={seen ? { y: "0%" } : undefined}
          transition={{ type: "spring", stiffness: 70, damping: 15, delay: i * 0.15 }}
          whileHover={{ y: "-3%" }}
        >
          {r ? (
            <Cutout r={r} className="h-full w-auto max-w-none" sizes="30vw" />
          ) : (
            <Portrait seed={i} className="h-[72%] w-full bg-transparent" />
          )}
        </motion.div>
      </div>
      <div>
        <p className="text-ss-caption text-[var(--ss-highlight)]">{r ? r.category : "Próximo anúncio"}</p>
        <p className="text-ss-h3">{r ? <><b>{r.first}</b> {r.last}</> : "Palestrante a anunciar"}</p>
      </div>
    </div>
  );
}

export function P4() {
  return (
    <Experience
      code="P4"
      title="Palestrantes que sobem do bloco"
      description="Ao rolar até a seção, cada palestrante sobe de dentro do seu bloco de cor, em sequência, e ultrapassa o topo. O último bloco mostra como fica um anúncio pendente."
      tags={["Palestrantes", "Scroll"]}
      stage="mist"
    >
      {(k) => (
        <div key={k} className="flex flex-col gap-8 px-ss-gutter py-14">
          <div className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
            <Riser r={refs[0]} i={0} tone="bg-ss-purple" />
            <Riser r={refs[1]} i={1} tone="bg-ss-navy" />
            <Riser i={2} tone="bg-ss-haze" />
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}
