"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, type PanInfo } from "motion/react";
import { asset } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Button } from "@/components/ds";
import { Experience } from "./Frame";
import { Portrait } from "./Portrait";
import { allSpeakers, territories, type Speaker, type Territory } from "./data";

const ease = m.ease.out;
const toneCls = (t: Territory) =>
  t.tone === "navy" ? "ss-surface-dark" : t.tone === "purple" ? "ss-surface-purple" : "ss-surface-light";

function SpeakerMini({ s, i, className }: { s: Speaker; i: number; className?: string }) {
  return (
    <motion.li
      className={cn("flex flex-col", className)}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.07 }}
    >
      <Portrait seed={s.seed} className="aspect-square w-full" />
      <div className="bg-ss-white p-3 text-ss-navy">
        <p className="text-ss-caption text-ss-purple">{s.category}</p>
        <p className="text-ss-small font-semibold">
          {s.first} {s.last}
        </p>
        <p className="text-ss-caption opacity-70">{s.role}</p>
      </div>
    </motion.li>
  );
}

const Note = () => (
  <p className="absolute bottom-3 right-4 z-20 text-ss-caption text-[var(--ss-fg-muted)]">Dados de exemplo</p>
);

/* =============================== T1 · Colunas expansíveis =============================== */
function T1Stage() {
  const [open, setOpen] = useState(territories[0].id);
  return (
    <div className="relative flex min-h-[620px] flex-col gap-px bg-[var(--ss-line)] lg:h-[640px] lg:flex-row">
      {territories.map((t) => {
        const on = t.id === open;
        return (
          <motion.section
            key={t.id}
            layout
            transition={{ duration: 0.7, ease: m.ease.inOut }}
            className={cn(toneCls(t), "relative flex min-h-24 flex-col overflow-hidden", on ? "lg:flex-[4]" : "lg:flex-1")}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(t.id)}
              onMouseEnter={() => setOpen(t.id)}
              className="ss-focus flex w-full items-center justify-between gap-4 p-6 text-left lg:h-full lg:flex-col lg:items-start lg:justify-between"
              style={on ? { height: "auto" } : undefined}
            >
              <span className="flex flex-col gap-1">
                <span className="text-ss-caption text-[var(--ss-fg-muted)]">{t.speakers.length} palestrantes</span>
                <span className="text-ss-h2 font-semibold">{t.name}</span>
              </span>
              <Image src={asset(t.art)} alt="" width={96} height={96} className={cn("size-16 transition-transform duration-700 lg:size-24", on && "rotate-90")} />
            </button>
            <AnimatePresence>
              {on ? (
                <motion.ul
                  className="grid grid-cols-2 gap-3 px-6 pb-6 sm:grid-cols-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  {t.speakers.map((s, i) => (
                    <SpeakerMini key={s.id} s={s} i={i} />
                  ))}
                </motion.ul>
              ) : null}
            </AnimatePresence>
          </motion.section>
        );
      })}
      <Note />
    </div>
  );
}

export function T1() {
  return (
    <Experience
      code="T1"
      title="Colunas que se expandem"
      description="Cada território é uma coluna. Ao passar o ponteiro ou tocar, ela ganha espaço e os palestrantes entram em cascata. No mobile vira lista empilhada."
      tags={["Territórios", "Hover"]}
      replay={false}
    >
      {() => <T1Stage />}
    </Experience>
  );
}

/* =============================== T2 · Card vira palco =============================== */
function T2Stage() {
  const [sel, setSel] = useState<Territory | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const close = () => {
    if (!sel) return;
    const id = sel.id;
    setSel(null);
    window.setTimeout(() => triggers.current[id]?.focus(), 650);
  };
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel]);

  return (
    <LayoutGroup id="t2">
      <div className="relative min-h-[640px] p-ss-gutter">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {territories.map((t) => (
            <li key={t.id}>
              <motion.button
                ref={(el) => {
                  triggers.current[t.id] = el;
                }}
                type="button"
                layoutId={`t2-card-${t.id}`}
                onClick={() => setSel(t)}
                className={cn(toneCls(t), "ss-focus group flex aspect-[3/4] w-full flex-col justify-between p-6 text-left")}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.6, ease: m.ease.inOut }}
              >
                <motion.span layoutId={`t2-art-${t.id}`} className="block size-20">
                  <Image src={asset(t.art)} alt="" width={96} height={96} className="size-full" />
                </motion.span>
                <span>
                  <motion.span layoutId={`t2-title-${t.id}`} className="block text-ss-h2 font-semibold">
                    {t.name}
                  </motion.span>
                  <span className="mt-2 inline-flex items-center gap-2 text-ss-small text-[var(--ss-highlight)]">
                    Ver palestrantes <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </motion.button>
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {sel ? (
            <motion.div
              key={sel.id}
              layoutId={`t2-card-${sel.id}`}
              role="dialog"
              aria-modal="false"
              aria-label={sel.name}
              className={cn(toneCls(sel), "absolute inset-3 z-10 flex flex-col gap-6 overflow-y-auto p-6 sm:inset-6 sm:p-10")}
              transition={{ duration: 0.6, ease: m.ease.inOut }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-5">
                  <motion.span layoutId={`t2-art-${sel.id}`} className="block size-16 sm:size-24">
                    <Image src={asset(sel.art)} alt="" width={96} height={96} className="size-full" />
                  </motion.span>
                  <div>
                    <p className="text-ss-small text-[var(--ss-fg-muted)]">Território</p>
                    <motion.p layoutId={`t2-title-${sel.id}`} className="text-ss-display font-semibold">
                      {sel.name}
                    </motion.p>
                  </div>
                </div>
                <Button size="sm" variant={sel.tone === "light" ? "solid" : "inverse"} onClick={close} autoFocus>
                  Fechar
                </Button>
              </div>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {sel.speakers.map((s, i) => (
                  <SpeakerMini key={s.id} s={s} i={i + 2} />
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <Note />
      </div>
    </LayoutGroup>
  );
}

export function T2() {
  return (
    <Experience
      code="T2"
      title="Card que vira palco"
      description="O card do território se transforma no painel completo (mesmo elemento, sem corte), levando ícone e título junto. Os palestrantes surgem depois. Esc ou Fechar devolve o card ao lugar."
      tags={["Territórios", "Shared layout"]}
      stage="mist"
      replay={false}
    >
      {() => <T2Stage />}
    </Experience>
  );
}

/* =============================== T3 · Baralho arrastável =============================== */
function T3Stage() {
  const [order, setOrder] = useState(territories.map((t) => t.id));
  const [fanned, setFanned] = useState(false);
  const top = territories.find((t) => t.id === order[0])!;
  const next = () => {
    setFanned(false);
    setOrder((o) => [...o.slice(1), o[0]]);
  };
  const prev = () => {
    setFanned(false);
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) (info.offset.x < 0 ? next : prev)();
  };
  return (
    <div
      className="relative grid min-h-[640px] items-center gap-10 p-ss-gutter lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      <div className="relative mx-auto aspect-[3/4] w-full max-w-72">
        {[...order].reverse().map((id) => {
          const t = territories.find((x) => x.id === id)!;
          const depth = order.indexOf(id);
          const isTop = depth === 0;
          return (
            <motion.div
              key={id}
              drag={isTop ? "x" : false}
              dragSnapToOrigin
              onDragEnd={isTop ? onDragEnd : undefined}
              animate={{ y: depth * -14, scale: 1 - depth * 0.05, rotate: depth * (depth % 2 ? 3 : -3), opacity: depth > 2 ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              whileDrag={{ rotate: 6, scale: 1.03 }}
              className={cn(toneCls(t), "absolute inset-0 flex cursor-grab touch-pan-y flex-col justify-between p-6 shadow-ss-raise active:cursor-grabbing")}
              style={{ zIndex: 10 - depth }}
              aria-hidden={!isTop}
            >
              <Image src={asset(t.art)} alt="" width={96} height={96} className="pointer-events-none size-20" draggable={false} />
              <div>
                <p className="text-ss-caption text-[var(--ss-fg-muted)]">Arraste para o lado</p>
                <p className="text-ss-h1 font-semibold">{t.name}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="ghost" onClick={prev} aria-label="Território anterior">
            ←
          </Button>
          <Button size="sm" variant="ghost" onClick={next} aria-label="Próximo território">
            →
          </Button>
          <Button size="sm" variant="primary" onClick={() => setFanned((v) => !v)} aria-expanded={fanned}>
            {fanned ? "Recolher" : `Abrir ${top.name}`}
          </Button>
        </div>
        <div className="relative h-72" aria-live="polite">
          <AnimatePresence>
            {fanned
              ? top.speakers.map((s, i) => (
                  <motion.div
                    key={s.id}
                    className="absolute bottom-0 left-1/2 w-32 origin-bottom sm:w-40"
                    initial={{ x: "-50%", rotate: 0, y: 60, opacity: 0 }}
                    animate={{ x: `calc(-50% + ${(i - 1.5) * 78}px)`, rotate: (i - 1.5) * 9, y: Math.abs(i - 1.5) * 14, opacity: 1 }}
                    exit={{ x: "-50%", rotate: 0, y: 60, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.05 }}
                  >
                    <Portrait seed={s.seed} className="aspect-[3/4] w-full border-4 border-ss-white" />
                    <p className="bg-ss-white px-2 py-1 text-ss-caption font-semibold text-ss-navy">
                      {s.first} {s.last}
                    </p>
                  </motion.div>
                ))
              : null}
          </AnimatePresence>
          {!fanned ? <p className="text-ss-body text-[var(--ss-fg-muted)]">Os palestrantes do território do topo se abrem em leque.</p> : null}
        </div>
      </div>
      <Note />
    </div>
  );
}

export function T3() {
  return (
    <Experience
      code="T3"
      title="Baralho de territórios"
      description="Territórios empilhados como cartas: arraste ou use as setas para trocar. Abrir espalha os palestrantes em leque. Funciona por teclado e toque."
      tags={["Territórios", "Arrastar"]}
      replay={false}
    >
      {() => <T3Stage />}
    </Experience>
  );
}

/* =============================== T4 · Filtro com FLIP =============================== */
function T4Stage() {
  const [f, setF] = useState<string>("all");
  const list = f === "all" ? allSpeakers : allSpeakers.filter((s) => s.territory.id === f);
  const opts = [{ id: "all", name: "Todos" }, ...territories];
  return (
    <div className="relative min-h-[640px] p-ss-gutter">
      <div role="group" aria-label="Filtrar por território" className="mb-6 flex flex-wrap gap-1 border-b border-[var(--ss-line)]">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={f === o.id}
            onClick={() => setF(o.id)}
            className={cn("ss-focus relative h-12 px-4 text-ss-small", f === o.id ? "font-semibold" : "text-[var(--ss-fg-muted)]")}
          >
            {f === o.id ? <motion.span layoutId="t4-pill" className="absolute inset-x-0 -bottom-px h-0.5 bg-ss-green" /> : null}
            {o.name}
          </button>
        ))}
      </div>
      <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.li
              key={s.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.45, ease }}
              className="flex flex-col"
            >
              <Portrait seed={s.seed} className="aspect-square" />
              <div className="border border-t-0 border-[var(--ss-line)] bg-ss-white p-3">
                <p className="text-ss-caption text-ss-purple">{s.territory.name}</p>
                <p className="text-ss-small font-semibold">
                  {s.first} {s.last}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <Note />
    </div>
  );
}

export function T4() {
  return (
    <Experience
      code="T4"
      title="Filtro com reorganização animada"
      description="Abas de território filtram a grade. Quem sai encolhe, quem fica desliza para a nova posição. É a opção mais direta para a página Palestrantes."
      tags={["Territórios", "Layout"]}
      stage="light"
      replay={false}
    >
      {() => <T4Stage />}
    </Experience>
  );
}

/* =============================== T5 · Órbita =============================== */
function T5Stage() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = territories[idx];
  const spin = !(paused || reduce);
  return (
    <div className="relative grid min-h-[680px] items-center gap-8 p-ss-gutter lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="flex flex-col gap-5">
        <p className="text-ss-small text-ss-green">Escolha um território</p>
        <div role="radiogroup" aria-label="Território" className="flex flex-col gap-1">
          {territories.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={i === idx}
              onClick={() => setIdx(i)}
              className={cn("ss-focus flex h-14 items-center justify-between border-b border-[var(--ss-line)] px-1 text-left text-ss-h3", i === idx && "font-semibold")}
            >
              {x.name}
              {i === idx ? <motion.span layoutId="t5-mark" className="h-0.5 w-10 bg-ss-green" /> : null}
            </button>
          ))}
        </div>
        <Button size="sm" variant="ghost" className="self-start" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
          {paused ? "Retomar órbita" : "Pausar órbita"}
        </Button>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-[34rem]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div aria-hidden className="absolute inset-[8%] rounded-full border border-[var(--ss-line)]" />
        <div aria-hidden className="absolute inset-[26%] rounded-full border border-dashed border-[var(--ss-line)]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            className="absolute inset-[34%] flex flex-col items-center justify-center gap-2 bg-ss-purple text-center"
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0, rotate: 20 }}
            transition={{ duration: 0.5, ease }}
          >
            <Image src={asset(t.art)} alt="" width={64} height={64} className="size-1/3" />
            <span className="px-2 text-ss-small font-semibold">{t.name}</span>
          </motion.div>
        </AnimatePresence>
        <motion.ul
          key={`o-${t.id}`}
          className="absolute inset-[8%]"
          animate={spin ? { rotate: 360 } : undefined}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        >
          {t.speakers.map((s, i) => {
            const a = (i / t.speakers.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <motion.li
                key={s.id}
                className="absolute left-1/2 top-1/2 w-[22%]"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ left: "50%", top: "50%", opacity: 0, scale: 0.4 }}
                animate={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%`, opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.1 + i * 0.08 }}
              >
                <motion.div animate={spin ? { rotate: -360 } : undefined} transition={{ duration: 60, ease: "linear", repeat: Infinity }}>
                  <Portrait seed={s.seed} className="aspect-square w-full rounded-full border-4 border-ss-green" />
                  <p className="mt-1 text-center text-ss-caption font-semibold">
                    {s.first} {s.last}
                  </p>
                </motion.div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
      <Note />
    </div>
  );
}

export function T5() {
  return (
    <Experience
      code="T5"
      title="Órbita de palestrantes"
      description="O território escolhido ocupa o centro e os palestrantes saem dele para uma órbita lenta. Passar o ponteiro pausa; há botão de pausa e versão parada para movimento reduzido."
      tags={["Territórios", "Imersivo"]}
      cost="Médio"
      replay={false}
    >
      {() => <T5Stage />}
    </Experience>
  );
}
