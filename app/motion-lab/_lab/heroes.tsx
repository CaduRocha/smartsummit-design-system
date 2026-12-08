"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { BrandLogo, ButtonLink, Button } from "@/components/ds";
import { Experience, useClientReducedMotion } from "./Frame";
import { DiceScene } from "./dice";

const ease = m.ease.out;

/* =============================== H1 =============================== */
function MaskLine({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={cn("block", className)}
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function H1Stage() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const reduce = useReducedMotion();
  return (
    <div
      className="relative grid min-h-[min(88vh,760px)] items-center gap-8 px-ss-gutter py-14 lg:grid-cols-[1.1fr_0.9fr]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width - 0.5) * 30);
        py.set(((e.clientY - r.top) / r.height - 0.5) * 30);
      }}
    >
      <div className="relative z-10 flex flex-col gap-8">
        <motion.p className="text-ss-small text-ss-green" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Smart Summit 2027 · Edição comemorativa
        </motion.p>
        <h4 className="text-ss-display-xl" aria-label="Dez anos conectando o Rio ao futuro dos negócios.">
          <MaskLine delay={0.15}>Dez anos</MaskLine>
          <MaskLine delay={0.27}>conectando o Rio ao</MaskLine>
          <MaskLine delay={0.39} className="font-semibold text-ss-green">
            futuro dos negócios.
          </MaskLine>
        </h4>
        <motion.span
          aria-hidden
          className="block h-1 w-40 origin-left bg-ss-green"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.9 }}
        />
        <motion.div
          className="flex flex-wrap gap-x-8 gap-y-2 text-ss-small"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 1.1 }}
        >
          <span>
            <b>4 e 5</b> de março de 2027
          </span>
          <span>ExpoRio Cidade Nova</span>
        </motion.div>
      </div>
      <motion.div
        className="relative mx-auto w-full max-w-[30rem]"
        initial={{ opacity: 0, x: 120, rotate: 10, scale: 0.9, filter: "blur(14px)" }}
        animate={{ opacity: 1, x: 0, rotate: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.4, ease, delay: 0.5 }}
      >
        <motion.div style={{ x: sx, y: sy }}>
          <DiceScene />
        </motion.div>
      </motion.div>
    </div>
  );
}

export function H1() {
  return (
    <Experience
      code="H1"
      title="Tipografia cinemática"
      description="Linhas saem de máscaras em sequência, a linha verde se desenha e dados 3D com as faces dos elementos da marca caem, rolam e se acomodam. A cena acompanha o ponteiro."
      tags={["Hero", "Entrada"]}
    >
      {(k) => <H1Stage key={k} />}
    </Experience>
  );
}

/* =============================== H2 =============================== */
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 999 + s) * 10000;
  return x - Math.floor(x) - 0.5;
};

function Tile({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={{ opacity: 0, x: rnd(i, 1) * 260, y: rnd(i, 2) * 220, rotate: rnd(i, 3) * 24, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 70, damping: 16, mass: 0.9, delay: 0.1 + i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

export function H2Stage() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-0 px-ss-gutter py-12 md:grid-cols-4">
      <Tile i={0} className="col-span-2 flex min-h-72 flex-col justify-between gap-6 bg-ss-white p-6 sm:p-10 md:row-span-2">
        <p className="text-ss-small text-[var(--ss-fg-muted)]">Investimentos, negócios e oportunidades!</p>
        <motion.p
          className="text-ss-display font-semibold"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.2, ease, delay: 0.9 }}
          style={{
            backgroundImage: `url(${asset(elements.gradienteFormaLivre)})`,
            backgroundSize: "cover",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Dez anos de Smart Summit
        </motion.p>
        <ButtonLink href="#h2" variant="solid" arrow className="self-start">
          Garanta seu ingresso
        </ButtonLink>
      </Tile>
      <Tile i={1}>
        <Image src={asset(elements.setaRoxo)} alt="" width={271} height={271} className="aspect-square w-full" />
      </Tile>
      <Tile i={2}>
        <Image src={asset(elements.alvoV2)} alt="" width={271} height={271} className="aspect-square w-full" />
      </Tile>
      <Tile i={3} className="col-span-2">
        <Image src={asset(elements.conexao)} alt="" width={812} height={271} className="h-full w-full object-cover" />
      </Tile>
      <Tile i={4} className="flex items-center bg-ss-white p-6">
        <p className="text-ss-h3">
          <b>4 e 5</b> de março
          <br />
          <span className="text-ss-small text-[var(--ss-fg-muted)]">ExpoRio</span>
        </p>
      </Tile>
      <Tile i={5} className="flex items-center justify-center bg-ss-white p-4">
        <BrandLogo variant="vertical" surface="light" width={150} />
      </Tile>
      <Tile i={6} className="col-span-2">
        <Image src={asset(elements.patternLivreV2)} alt="" width={812} height={271} className="h-full w-full object-cover" />
      </Tile>
    </div>
  );
}

export function H2() {
  return (
    <Experience
      code="H2"
      title="Montagem em blocos"
      description="Os blocos oficiais chegam de direções diferentes e se encaixam na grade do guia, com mola. O título em degradê de forma livre se revela da esquerda para a direita."
      tags={["Hero", "Grade"]}
      stage="mist"
    >
      {(k) => <H2Stage key={k} />}
    </Experience>
  );
}

/* =============================== H3 =============================== */
function H3Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useClientReducedMotion();
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.55], [32, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 1.15}% ${v}% ${v * 1.15}%)`);
  const t1 = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const t2 = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const t2y = useTransform(scrollYProgress, [0.55, 0.8], [30, 0]);

  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().then(() => setPlaying(true)).catch(() => {});
      else {
        v.pause();
        setPlaying(false);
      }
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div ref={ref} className={reduce ? "" : "h-[220vh]"}>
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] min-h-[520px] items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: reduce ? "none" : clip }}>
          <video
            ref={video}
            className="h-full w-full object-cover"
            src={asset(media.aftermovie)}
            poster={asset(media.aftermoviePoster)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
          />
          <div aria-hidden className="absolute inset-0 bg-ss-navy/55" />
        </motion.div>
        <motion.p style={{ opacity: reduce ? 0 : t1 }} className="relative z-10 px-6 text-center text-ss-display">
          Role para <b className="text-ss-green">abrir o palco</b>
        </motion.p>
        <motion.div
          style={{ opacity: reduce ? 1 : t2, y: reduce ? 0 : t2y }}
          className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10"
        >
          <div>
            <p className="text-ss-small text-ss-green">Aftermovie 2025</p>
            <p className="text-ss-display">
              Dez anos de <b>palco</b>
            </p>
          </div>
          <Button variant="inverse" size="sm" onClick={toggle} aria-pressed={!playing}>
            {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

export function H3() {
  return (
    <Experience
      code="H3"
      title="Reel com máscara no scroll"
      description="O aftermovie começa recortado num bloco e se abre até ocupar a tela conforme a rolagem. O texto troca no meio do caminho. Vídeo só toca visível e tem pausa."
      tags={["Hero", "Scroll", "Vídeo"]}
      cost="Médio"
      replay={false}
      lazy={false}
    >
      {() => <H3Stage />}
    </Experience>
  );
}

/* =============================== H4 =============================== */
const steps = [
  { k: "Edição comemorativa", v: "10 anos", sub: "de Smart Summit" },
  { k: "Datas", v: "4 e 5", sub: "de março de 2027" },
  { k: "Local", v: "ExpoRio", sub: "Cidade Nova, Rio de Janeiro" },
];

export function H4Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useClientReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const rotY = useTransform(p, [0, 1], [-28, 28]);
  const rotZ = useTransform(p, [0, 1], [-6, 6]);
  const scale = useTransform(p, [0, 0.5, 1], [0.85, 1.05, 0.9]);
  const bgX = useTransform(p, [0, 1], ["0%", "-30%"]);
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(2, Math.floor(v * 3))));

  if (reduce) {
    return (
      <div className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.k} className="bg-ss-navy p-8">
            <p className="text-ss-small text-ss-green">{s.k}</p>
            <p className="text-ss-display font-semibold">{s.v}</p>
            <p className="text-ss-small">{s.sub}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="h-[300vh]">
      <div className="sticky top-16 grid h-[calc(100dvh-4rem)] min-h-[560px] items-center gap-6 overflow-hidden px-ss-gutter lg:grid-cols-2">
        <motion.div aria-hidden style={{ x: bgX }} className="absolute inset-y-0 left-0 -z-10 flex w-[200%] items-center opacity-[0.07]">
          <Image src={asset(elements.patternLivreV1)} alt="" width={812} height={271} className="w-1/2" />
          <Image src={asset(elements.patternLivreV2)} alt="" width={812} height={271} className="w-1/2" />
        </motion.div>
        <div className="relative z-10 order-2 flex flex-col gap-6 lg:order-1">
          <div className="flex gap-2" aria-hidden>
            {steps.map((_, i) => (
              <span key={i} className="h-1 w-12 overflow-hidden bg-ss-white/15">
                <motion.span className="block h-full origin-left bg-ss-green" animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.4 }} />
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
        <div className="order-1 mx-auto w-full max-w-[22rem] [perspective:1000px] lg:order-2 lg:max-w-[30rem]">
          <motion.div style={{ rotateY: rotY, rotateZ: rotZ, scale }}>
            <Image src={asset(elements.elemento3d)} alt="" width={919} height={864} className="w-full [filter:var(--ss-depth-filter)]" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function H4() {
  return (
    <Experience
      code="H4"
      title="Palco 3D guiado pelo scroll"
      description="A seção fica fixa enquanto a rolagem gira o elemento 3D e troca três mensagens: 10 anos, datas e local. Barra de progresso em três etapas."
      tags={["Hero", "Scroll", "3D"]}
      cost="Médio"
      replay={false}
      lazy={false}
    >
      {() => <H4Stage />}
    </Experience>
  );
}
