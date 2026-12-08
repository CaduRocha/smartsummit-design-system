"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { asset, elements } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { BrandLogo, Button } from "@/components/ds";
import { Experience } from "./Frame";
import { Portrait } from "./Portrait";
import { allSpeakers, territories, SAMPLE_NOTE } from "./data";

const ease = m.ease.out;
const sample = territories[0].speakers;
const Note = ({ className }: { className?: string }) => (
  <p className={cn("text-ss-caption text-[var(--ss-fg-muted)]", className)}>{SAMPLE_NOTE}</p>
);

/* =============================== S1 · Tilt com brilho =============================== */
function TiltCard({ i }: { i: number }) {
  const s = sample[i];
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 120, damping: 16 });
  const sy = useSpring(py, { stiffness: 120, damping: 16 });
  const rotateY = useTransform(sx, [0, 1], [-14, 14]);
  const rotateX = useTransform(sy, [0, 1], [12, -12]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.35), transparent 55%)`;
  const [hover, setHover] = useState(false);
  return (
    <div className="[perspective:900px]">
      <motion.article
        tabIndex={0}
        aria-label={`${s.first} ${s.last}, ${s.category}`}
        className="ss-focus relative aspect-[3/4] w-full bg-ss-navy text-ss-white [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX, rotateY }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType === "touch") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          px.set(0.5);
          py.set(0.5);
        }}
      >
        <Image
          src={asset([elements.patternBoxV1, elements.patternBoxV2, elements.alvoV2][i % 3])}
          alt=""
          fill
          sizes="30vw"
          className="object-cover opacity-30 [transform:translateZ(-20px)]"
        />
        <div className="absolute inset-x-[12%] top-[10%] [transform:translateZ(40px)]">
          <Portrait seed={s.seed} className="aspect-square w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-ss-purple p-5 [transform:translateZ(70px)]">
          <p className="text-ss-caption text-ss-green">{s.category}</p>
          <p className="text-ss-h3">
            <b className="block">{s.first}</b>
            {s.last}
          </p>
          <p className="text-ss-caption opacity-80">{s.role}</p>
        </div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 [transform:translateZ(90px)]" style={{ background: glare }} animate={{ opacity: hover ? 1 : 0 }} />
      </motion.article>
    </div>
  );
}

export function S1() {
  return (
    <Experience
      code="S1"
      title="Card 3D com brilho"
      description="O card inclina seguindo o ponteiro, com três camadas em profundidades diferentes (fundo, foto, nome) e um reflexo de luz. No toque e em movimento reduzido fica plano."
      tags={["Speaker card", "3D"]}
      replay={false}
    >
      {() => (
        <div className="flex flex-col gap-6 p-ss-gutter py-12">
          <div className="mx-auto grid w-full max-w-4xl gap-8 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <TiltCard key={i} i={i} />
            ))}
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}

/* =============================== S2 · Revelação por máscara =============================== */
function RevealCard({ i }: { i: number }) {
  const s = sample[i];
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className="ss-focus group relative block aspect-[3/4] w-full overflow-hidden bg-ss-purple text-left text-ss-white"
    >
      <motion.div className="absolute inset-0" animate={{ clipPath: open ? "inset(0 0 46% 0)" : "inset(0 0 0% 0)", scale: open ? 1.04 : 1 }} transition={{ duration: 0.6, ease }}>
        <Portrait seed={s.seed} className="h-full w-full" />
      </motion.div>
      <motion.span
        aria-hidden
        className="absolute left-0 top-0 h-full w-1.5 origin-top bg-ss-green"
        animate={{ scaleY: open ? 1 : 0 }}
        transition={{ duration: 0.5, ease }}
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5">
        <span className="text-ss-caption text-ss-green">{s.category}</span>
        <span className="block overflow-hidden text-ss-h3">
          <motion.span className="block font-semibold" animate={{ y: open ? 0 : 0 }}>
            {s.first} {s.last}
          </motion.span>
        </span>
        <motion.span
          className="block text-ss-small"
          initial={false}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : 16, height: open ? "auto" : 0 }}
          transition={{ duration: 0.45, ease, delay: open ? 0.12 : 0 }}
        >
          {s.role}. Mini bio do palestrante, de 50 a 500 caracteres, vinda do cadastro.
          <span className="mt-3 flex items-center gap-2 font-semibold text-ss-green">
            Ver palestra <span aria-hidden>→</span>
          </span>
        </motion.span>
      </div>
    </button>
  );
}

export function S2() {
  return (
    <Experience
      code="S2"
      title="Foto que recolhe e revela a bio"
      description="No hover, foco ou toque, a foto recolhe por máscara, uma barra verde se desenha e a mini bio sobe. Bom para a grade da página Palestrantes."
      tags={["Speaker card", "Máscara"]}
      stage="mist"
      replay={false}
    >
      {() => (
        <div className="flex flex-col gap-6 p-ss-gutter py-12">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <RevealCard key={i} i={i} />
            ))}
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}

/* =============================== S3 · Flip =============================== */
function FlipCard({ i }: { i: number }) {
  const s = sample[i];
  const [flip, setFlip] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={flip}
      aria-label={`${s.first} ${s.last}: ${flip ? "mostrar foto" : "mostrar detalhes"}`}
      onClick={() => setFlip((v) => !v)}
      className="ss-focus block w-full [perspective:1100px]"
    >
      <motion.div
        className="relative aspect-[3/4] w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
      >
        <div className="absolute inset-0 flex flex-col bg-ss-navy text-left text-ss-white [backface-visibility:hidden]">
          <Portrait seed={s.seed} className="flex-1" />
          <div className="p-4">
            <p className="text-ss-small font-semibold">
              {s.first} {s.last}
            </p>
            <p className="text-ss-caption text-ss-green">Toque para virar</p>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-between bg-ss-purple p-5 text-left text-ss-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Image src={asset(elements.setaNavy)} alt="" width={56} height={56} className="size-12" />
          <div className="flex flex-col gap-2">
            <p className="text-ss-caption text-ss-green">{s.category}</p>
            <p className="text-ss-h3">
              <b className="block">{s.first}</b>
              {s.last}
            </p>
            <p className="text-ss-caption">{s.role}</p>
            <p className="text-ss-caption opacity-80">Palestra, palco e horário vêm da programação publicada.</p>
          </div>
        </div>
      </motion.div>
    </button>
  );
}

export function S3() {
  return (
    <Experience
      code="S3"
      title="Card que vira"
      description="Frente com foto, verso com categoria, cargo e sessão. Gira com mola ao clicar ou tocar, e funciona por teclado."
      tags={["Speaker card", "Flip"]}
      replay={false}
    >
      {() => (
        <div className="flex flex-col gap-6 p-ss-gutter py-12">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <FlipCard key={i} i={i} />
            ))}
          </div>
          <Note className="text-center" />
        </div>
      )}
    </Experience>
  );
}

/* =============================== S4 · Carrossel com foco central =============================== */
function CarouselItem({ s, container }: { s: (typeof allSpeakers)[number]; container: React.RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollXProgress } = useScroll({ container, target: ref, axis: "x", offset: ["start end", "end start"] });
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.82, 1, 0.82]);
  const dim = useTransform(scrollXProgress, [0, 0.5, 1], [0.5, 0, 0.5]);
  const rotate = useTransform(scrollXProgress, [0, 0.5, 1], [-4, 0, 4]);
  return (
    <motion.li ref={ref} style={{ scale, rotate }} className="w-[62vw] shrink-0 snap-center sm:w-64">
      <div className="relative">
        <Portrait seed={s.seed} className="aspect-[3/4] w-full" />
        <motion.div aria-hidden className="absolute inset-0 bg-ss-navy" style={{ opacity: dim }} />
      </div>
      <div className="bg-ss-white p-4 text-ss-navy">
        <p className="text-ss-caption text-ss-purple">{s.territory.name}</p>
        <p className="text-ss-small font-semibold">
          {s.first} {s.last}
        </p>
      </div>
    </motion.li>
  );
}

function S4Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 280, behavior: "smooth" });
  return (
    <div className="flex flex-col gap-6 py-12">
      <div
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label="Carrossel de palestrantes"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="ss-focus overflow-x-auto [scrollbar-width:none] [scroll-snap-type:x_mandatory]"
      >
        <ul className="flex w-max gap-4 px-[19vw] sm:px-[calc(50%-8rem)]">
          {allSpeakers.slice(0, 10).map((s) => (
            <CarouselItem key={s.id} s={s} container={ref} />
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Button size="sm" variant="inverse" onClick={() => go(-1)} aria-label="Anterior">
          ←
        </Button>
        <Button size="sm" variant="inverse" onClick={() => go(1)} aria-label="Próximo">
          →
        </Button>
      </div>
      <Note className="text-center" />
    </div>
  );
}

export function S4() {
  return (
    <Experience
      code="S4"
      title="Carrossel com foco no centro"
      description="Rolagem nativa com encaixe: o card do centro cresce e os laterais recuam e giram levemente. Arraste, use as setas ou o teclado. Base para os 3 carrosséis da Home do PRD."
      tags={["Speaker card", "Carrossel"]}
      replay={false}
    >
      {() => <S4Stage />}
    </Experience>
  );
}

/* =============================== S5 · Card editorial do guia =============================== */
function S5Stage() {
  const s = sample[0];
  const from = (x: number, y: number, d: number) => ({
    initial: { opacity: 0, x, y },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: 0.8, ease, delay: d },
  });
  return (
    <div className="flex flex-col items-center gap-6 p-ss-gutter py-12">
      <div className="grid aspect-square w-full max-w-[34rem] grid-cols-[3fr_1fr] grid-rows-[3fr_2fr] overflow-hidden bg-ss-white">
        <motion.div {...from(-60, 0, 0.1)} className="relative">
          <Portrait seed={1} className="absolute inset-0" />
        </motion.div>
        <div className="grid grid-rows-[1fr_1fr_1fr]">
          <motion.div {...from(0, -60, 0.25)} className="flex items-center justify-center bg-ss-navy p-2">
            <BrandLogo variant="reduzida" surface="dark" width={48} />
          </motion.div>
          <motion.div {...from(60, 0, 0.35)} className="flex flex-col justify-center bg-ss-purple p-2 text-ss-white">
            <span className="text-ss-caption font-semibold text-ss-green">4 e 5 de</span>
            <span className="text-ss-small">Março</span>
          </motion.div>
          <motion.div {...from(60, 0, 0.45)} className="relative">
            <Image src={asset(elements.patternBoxV1)} alt="" fill sizes="10rem" className="object-cover" />
          </motion.div>
        </div>
        <motion.div {...from(0, 60, 0.5)} className="flex flex-col justify-center gap-1 bg-ss-purple px-6 text-ss-white sm:px-10">
          <span className="text-ss-caption">Palestrante confirmado</span>
          <span className="block overflow-hidden">
            <motion.span className="block text-ss-h2 font-semibold" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease, delay: 0.9 }}>
              Nome
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span className="block text-ss-h2" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease, delay: 1 }}>
              Sobrenome
            </motion.span>
          </span>
          <motion.span className="text-ss-caption text-ss-green" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            Cargo
          </motion.span>
        </motion.div>
        <motion.div {...from(60, 60, 0.6)} className="relative">
          <Image src={asset(elements.patternLivreV1)} alt="" fill sizes="10rem" className="object-cover" />
        </motion.div>
      </div>
      <p className="max-w-md text-center text-ss-caption text-[var(--ss-fg-muted)]">
        Layout do exemplo “versão sem blocos” do Guia Pocket. Serve para o site e para gerar as artes de divulgação.
      </p>
    </div>
  );
}

export function S5() {
  return (
    <Experience code="S5" title="Card editorial do guia" description="Reproduz a composição oficial de palestrante confirmado: cada bloco entra de uma borda e o nome sobe da máscara. Pensado para destaque na Home e posts." tags={["Speaker card", "Marca"]} stage="mist">
      {(k) => <S5Stage key={k} />}
    </Experience>
  );
}
