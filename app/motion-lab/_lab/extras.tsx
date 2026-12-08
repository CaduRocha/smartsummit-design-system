"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Button } from "@/components/ds";
import { Experience } from "./Frame";
import { EVENT_START } from "./data";

const ease = m.ease.out;

/* =============================== X1 · Contagem regressiva =============================== */
function Digit({ v }: { v: string }) {
  return (
    <span className="relative inline-block h-[1.15em] w-[0.72em] overflow-hidden text-center tabular-nums">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={v}
          className="absolute inset-0"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {v}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function X1Stage() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = now === null ? null : Math.max(0, EVENT_START.getTime() - now);
  const parts =
    diff === null
      ? null
      : [
          { k: "dias", v: Math.floor(diff / 864e5) },
          { k: "horas", v: Math.floor(diff / 36e5) % 24 },
          { k: "minutos", v: Math.floor(diff / 6e4) % 60 },
          { k: "segundos", v: Math.floor(diff / 1e3) % 60 },
        ];
  return (
    <div className="flex min-h-[460px] flex-col items-center justify-center gap-8 p-ss-gutter text-center">
      <p className="text-ss-small text-ss-green">Faltam para o Smart Summit 2027</p>
      <div className="grid grid-cols-2 gap-px bg-[var(--ss-line)] sm:grid-cols-4" role="timer" aria-label="Contagem regressiva até 4 de março de 2027">
        {(parts ?? [{ k: "dias" }, { k: "horas" }, { k: "minutos" }, { k: "segundos" }]).map((p) => (
          <div key={p.k} className="flex min-w-32 flex-col items-center gap-1 bg-ss-navy px-6 py-5">
            <span className="text-ss-display font-semibold" aria-hidden>
              {"v" in p && p.v !== undefined
                ? String(p.v).padStart(p.k === "dias" ? 3 : 2, "0").split("").map((d, i) => <Digit key={i} v={d} />)
                : "—"}
            </span>
            <span className="text-ss-small text-[var(--ss-fg-muted)]">{p.k}</span>
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="off">
        {parts ? `${parts[0].v} dias, ${parts[1].v} horas` : ""}
      </p>
      <p className="text-ss-caption text-[var(--ss-fg-muted)]">Até 4 de março de 2027, 0h (Brasília). O horário de abertura entra quando a programação for publicada.</p>
    </div>
  );
}

export function X1() {
  return (
    <Experience
      code="X1"
      title="Contagem regressiva"
      description="Dígitos trocam com rolagem vertical a cada segundo. Útil no hero ou na página Inscrições para criar urgência na virada de lote."
      tags={["Extra", "Vendas"]}
      replay={false}
    >
      {() => <X1Stage />}
    </Experience>
  );
}

/* =============================== X2 · Marquee guiado pela rolagem =============================== */
const words = ["Investimentos", "Negócios", "Oportunidades", "Rio de Janeiro", "10 anos"];

function X2Stage() {
  const reduce = useReducedMotion();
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
    const w = track.current.scrollWidth / 2;
    let next = x.get() - dir.current * (70 + Math.abs(f) * 40) * (delta / 1000);
    if (next <= -w) next += w;
    if (next > 0) next -= w;
    x.set(next);
  });
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {words.map((w, i) => (
        <span key={w} className="flex items-center gap-8">
          <span className={cn("text-ss-display whitespace-nowrap", i % 2 === 1 && "font-semibold text-ss-green")}>{w}</span>
          <Image src={asset([elements.setaRoxo, elements.alvoV2, elements.patternBoxV2][i % 3])} alt="" width={72} height={72} className="size-16 shrink-0" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="flex min-h-[380px] flex-col justify-center gap-8 py-12">
      <div className="overflow-hidden" aria-label={words.join(", ")} role="img">
        <motion.div ref={track} className="flex w-max" style={{ x }}>
          {row}
          {row}
        </motion.div>
      </div>
      <Button size="sm" variant="inverse" className="self-center" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
        {paused ? "Retomar" : "Pausar"} faixa
      </Button>
    </div>
  );
}

export function X2() {
  return (
    <Experience
      code="X2"
      title="Faixa que responde à rolagem"
      description="A faixa corre devagar sozinha, acelera com a velocidade da rolagem e inverte quando você rola para cima. Tem pausa e fica parada com movimento reduzido."
      tags={["Extra", "Scroll"]}
      stage="purple"
      replay={false}
    >
      {() => <X2Stage />}
    </Experience>
  );
}

/* =============================== X3 · Transição em blocos =============================== */
const COLS = 8;
const ROWS = 5;
const pages = [
  { id: "home", label: "Home", title: "Dez anos de Smart Summit", img: media.auditorio },
  { id: "prog", label: "Programação", title: "Dois dias, vários palcos", img: media.palcoLuzes },
  { id: "ins", label: "Inscrições", title: "Pessoa física, empresas e grupos", img: media.plateia },
];
const tileColor = (i: number) => (i % 7 === 3 ? "bg-ss-green" : i % 3 === 0 ? "bg-ss-purple" : "bg-ss-navy");

function X3Stage() {
  const [page, setPage] = useState(0);
  const [cover, setCover] = useState(false);
  const reduce = useReducedMotion();
  const busy = useRef(false);
  const go = (i: number) => {
    if (i === page || busy.current) return;
    if (reduce) return setPage(i);
    busy.current = true;
    setCover(true);
    window.setTimeout(() => {
      setPage(i);
      setCover(false);
      window.setTimeout(() => (busy.current = false), 700);
    }, 750);
  };
  const p = pages[page];
  return (
    <div className="relative min-h-[560px]">
      <nav aria-label="Páginas de exemplo" className="relative z-20 flex gap-1 bg-ss-navy px-4">
        {pages.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-current={i === page ? "page" : undefined}
            onClick={() => go(i)}
            className={cn("ss-focus relative h-14 px-4 text-ss-small", i === page ? "font-semibold" : "text-[var(--ss-fg-muted)]")}
          >
            {x.label}
            {i === page ? <motion.span layoutId="x3-ind" className="absolute inset-x-4 bottom-2 h-0.5 bg-ss-green" /> : null}
          </button>
        ))}
      </nav>
      <div className="relative h-[500px] overflow-hidden">
        <Image src={asset(p.img)} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ss-navy/55" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="text-ss-small text-ss-green">{p.label}</p>
          <p className="text-ss-display">{p.title}</p>
          <p className="text-ss-caption text-[var(--ss-fg-muted)]">Foto: Smart Summit 2025</p>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
          {Array.from({ length: COLS * ROWS }).map((_, i) => {
            const c = i % COLS;
            const r = Math.floor(i / COLS);
            const d = (c + r) * 0.035;
            return (
              <motion.span
                key={i}
                className={cn("block origin-bottom-left", tileColor(i))}
                initial={false}
                animate={{ scale: cover ? 1.02 : 0 }}
                transition={{ duration: 0.4, ease, delay: cover ? d : 0.3 - d / 3 }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function X3() {
  return (
    <Experience
      code="X3"
      title="Transição de página em blocos"
      description="Ao trocar de página, blocos nas cores da marca cobrem a tela em diagonal e revelam a página nova. Candidata à transição entre as páginas do site."
      tags={["Extra", "Transição"]}
      cost="Médio"
      replay={false}
    >
      {() => <X3Stage />}
    </Experience>
  );
}
