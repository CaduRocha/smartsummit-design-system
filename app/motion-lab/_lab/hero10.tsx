"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { asset, media } from "@/lib/ds/assets";
import { BrandLogo, Button } from "@/components/ds";
import { Experience, useClientReducedMotion } from "./Frame";

/** Textos do hero (briefing de 04/12/2026). Data oficial: PRD v2.2. */
const COPY = {
  slogan: "Conectando Mercados. Movimentando o Futuro",
  date: "4 e 5 de março",
  place: "ExpoRio",
};

/** Oferta do card de preço (valores do layout aprovado; troque pelos dados reais do backoffice). */
export type H5Oferta = {
  badge: string;
  ticket: string;
  price: number;
  nextPrice: number;
  nextDate: string; // "06/01"
  endsLabel: string; // "22/12"
  endsAt: string; // ISO; fim do preço atual (contagem regressiva)
  left: number;
  total: number;
  cta: string;
};
export const h5Oferta: H5Oferta = {
  badge: "Pré-venda exclusiva para colaboradores",
  ticket: "Ingresso VIP · pré-venda",
  price: 599,
  nextPrice: 999,
  nextDate: "06/01",
  endsLabel: "22/12",
  endsAt: "2026-12-22T23:59:59-03:00",
  left: 18,
  total: 30,
  cta: "Garantir meu VIP",
};

const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;
const pad = (v: number) => String(v).padStart(2, "0");

function useCountdown(iso: string, on: boolean) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!on) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  const ms = now == null ? 0 : Math.max(0, new Date(iso).getTime() - now);
  const sec = Math.floor(ms / 1000);
  return { d: Math.floor(sec / 86400), h: Math.floor((sec % 86400) / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60 };
}

/** Fase final: título à esquerda e card de preço com contagem regressiva à direita. */
function H5Oferta({ o, reduce }: { o: H5Oferta; reduce: boolean }) {
  const c = useCountdown(o.endsAt, true);
  const sold = Math.min(1, Math.max(0, (o.total - o.left) / o.total));
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease, delay } };
  const cells: [number, string][] = [
    [c.d, "dias"],
    [c.h, "horas"],
    [c.m, "min"],
    [c.s, "seg"],
  ];
  return (
    <div className="mx-auto grid w-full max-w-[84rem] items-center gap-10 py-6 lg:grid-cols-[1fr_minmax(0,36rem)] lg:gap-16">
      {/* título */}
      <motion.div {...rise(0)} className="flex flex-col items-start gap-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-ss-green/40 bg-ss-green/10 px-4 py-2 text-ss-small font-semibold text-ss-green">
          <span aria-hidden className="size-2 rounded-full bg-ss-green/60" />
          {o.badge}
        </span>
        <h4 className="leading-[1.02]">
          <span className="block text-[clamp(1.925rem,4.48vw,4.025rem)] font-light">Smart Summit</span>
          <span className="block text-[clamp(1.925rem,4.48vw,4.025rem)] font-semibold text-ss-green">10 Anos</span>
        </h4>
        <p className="text-[clamp(1.125rem,2vw,1.75rem)]">
          <b className="font-semibold">{COPY.date}</b> · {COPY.place}
        </p>
      </motion.div>

      {/* preço */}
      <motion.div
        {...rise(0.25)}
        className="flex flex-col gap-5 border border-white/20 bg-[color-mix(in_oklab,var(--color-ss-navy)_78%,transparent)] p-6 backdrop-blur-md sm:p-9"
      >
        <div className="flex items-start justify-between gap-4 text-ss-small">
          <span className="font-semibold text-ss-green">{o.ticket}</span>
          <span className="text-white/80">
            Restam <b className="text-white">{o.left}</b> de {o.total}
          </span>
        </div>
        <p className="flex items-end gap-3">
          <span className="text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none">{brl(o.price)}</span>
          <span className="pb-1 text-ss-body font-semibold text-ss-green">hoje</span>
        </p>
        <div className="h-1.5 w-full rounded-full bg-white/10" role="progressbar" aria-label="Ingressos vendidos" aria-valuemin={0} aria-valuemax={o.total} aria-valuenow={o.total - o.left}>
          <span className="block h-full rounded-full bg-gradient-to-r from-ss-purple to-ss-green" style={{ width: `${sold * 100}%` }} />
        </div>
        <div className="grid grid-cols-2 gap-3 text-ss-small">
          <div className="flex flex-col gap-2 border-t-2 border-ss-green pt-3">
            <span className="text-[0.75rem] font-semibold text-ss-green">Hoje</span>
            <b>{brl(o.price)}</b>
          </div>
          <div className="flex flex-col gap-2 border-t-2 border-white/20 pt-3 text-white/75">
            <span className="text-[0.75rem]">Em {o.nextDate}</span>
            <span>{brl(o.nextPrice)}</span>
          </div>
        </div>
        <p className="text-ss-small text-white/80">
          O preço de {brl(o.price)} termina em {o.endsLabel}
        </p>
        <div className="grid grid-cols-4 gap-2" aria-label={`Faltam ${c.d} dias, ${c.h} horas, ${c.m} minutos e ${c.s} segundos`}>
          {cells.map(([v, l], k) => (
            <div key={l} aria-hidden className="flex flex-col items-center justify-center gap-1 border border-white/20 py-4">
              <b className={k < 2 ? "text-ss-small" : "text-[clamp(1.5rem,2.4vw,2rem)] leading-none"}>{pad(v)}</b>
              <span className="text-[0.75rem] text-white/75">{l}</span>
            </div>
          ))}
        </div>
        <Button variant="primary" size="lg" arrow className="w-full justify-center">
          {o.cta}
        </Button>
      </motion.div>
    </div>
  );
}

type Phase = "count" | "logo" | "info";
const ease = [0.22, 1, 0.36, 1] as const;

export function H5Stage({ oferta = h5Oferta }: { oferta?: H5Oferta } = {}) {
  const reduce = useClientReducedMotion();
  const [n, setN] = useState(1);
  const [phase, setPhase] = useState<Phase>("count");
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  // >0: visível (dispara a sequência); <0: saiu da tela (próxima entrada repete)
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.4) setVisit((v) => (v > 0 ? v : v === 0 ? 1 : -v + 1));
        else if (!e.isIntersecting) setVisit((v) => (v > 0 ? -v : v));
      },
      { threshold: [0, 0.4, 0.7] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (visit <= 0) return;
    if (reduce) {
      setN(10);
      setPhase("info");
      return;
    }
    setN(1);
    setPhase("count");
    const timers: number[] = [];
    // 1 → 10: começa lento, acelera no meio e desacelera no final
    const ctl = animate(1, 10, {
      duration: 6.5,
      delay: 0.6,
      ease: [0.45, 0, 0.25, 1],
      onUpdate: (v) => setN(Math.min(10, Math.max(1, Math.floor(v + 0.0001)))),
      onComplete: () => {
        setN(10);
        timers.push(window.setTimeout(() => setPhase("logo"), 2200));
        timers.push(window.setTimeout(() => setPhase("info"), 2200 + 5200));
      },
    });
    return () => {
      ctl.stop();
      timers.forEach(clearTimeout);
    };
  }, [visit, reduce]);

  // saída pela rolagem: conteúdo sobe, desfoca e escurece
  useEffect(() => {
    const el = root.current;
    if (!el || reduce) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const pr = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      if (stage.current) {
        stage.current.style.opacity = String(Math.max(0, 1 - 1.5 * pr));
        stage.current.style.transform = `translateY(${-90 * pr}px) scale(${1 - 0.1 * pr})`;
        stage.current.style.filter = pr > 0 ? `blur(${8 * pr}px)` : "none";
      }
      const sh = el.querySelector<HTMLElement>("[data-h5-shade]");
      if (sh) sh.style.opacity = String(Math.min(1, 1.2 * pr));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    run();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      setPlaying(false);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      else v.pause();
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
    <div ref={root} className="relative isolate min-h-[max(560px,calc(100dvh-4rem))] overflow-hidden bg-ss-navy text-ss-white">
      {/* vídeo com máscara azul da marca (navy no lugar do P&B) + véu + vinheta */}
      <video
        ref={video}
        className="absolute inset-0 -z-20 h-full w-full object-cover [filter:grayscale(1)_contrast(1.1)]"
        src={asset(media.aftermovie)}
        poster={asset(media.aftermoviePoster)}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 -z-20 bg-ss-navy mix-blend-color" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ss-navy/60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ss-navy)_95%)]" />
      <div aria-hidden data-h5-shade="" className="h5-shade" />

      {phase !== "info" && (
        <h4 className="sr-only">
          Smart Summit 2027, 10 anos. {COPY.slogan}. {COPY.date}, {COPY.place}.
        </h4>
      )}

      {/* contador → logo + "Garanta seu ingresso" → título e preço */}
      <div ref={stage} className="h5-stage relative flex min-h-[max(560px,calc(100dvh-4rem))] items-center justify-center px-6 py-16 sm:px-10">
        <AnimatePresence mode="wait">
          {phase === "count" ? (
            <motion.div
              key="count"
              aria-hidden
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.18, filter: "blur(16px)" }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="relative block h-[1.05em] overflow-hidden text-[clamp(7rem,26vw,20rem)] font-semibold leading-none tabular-nums">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={n}
                    className={`block text-center ${n === 10 ? "text-ss-green" : ""}`}
                    initial={{ y: "60%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-60%", opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {n}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="mt-2 text-[clamp(1.25rem,3vw,2.25rem)]">{n === 1 ? "ano" : "anos"}</span>
              <span className="h5-track" aria-hidden>
                <span style={{ transform: `scaleX(${n / 10})` }} />
              </span>
            </motion.div>
          ) : phase === "logo" ? (
            <motion.div
              key="logo"
              className="flex w-full max-w-4xl flex-col items-center gap-8 text-center"
              initial={{ opacity: 0, scale: 0.92, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)", transition: { duration: 0.8 } }}
              transition={{ duration: 1.6, ease }}
            >
              <div className="w-[min(88vw,46rem)]" aria-hidden>
                <BrandLogo variant="horizontal" surface="dark" width={736} className="!w-full" priority />
              </div>
              <span className="flex flex-col items-center gap-1 sm:flex-row" style={{ columnGap: "0.4em" }} aria-hidden>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-[clamp(1.125rem,2.6vw,2rem)]"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 1.3, ease, delay: 1.4 }}
                  >
                    Conectando <b className="text-ss-green">Mercados</b>.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-[clamp(1.125rem,2.6vw,2rem)]"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 1.3, ease, delay: 2.6 }}
                  >
                    Movimentando o <b className="text-ss-green">Futuro</b>
                  </motion.span>
                </span>
              </span>
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 3.9 }}>
                <Button variant="primary" size="lg" arrow onClick={() => setPhase("info")}>
                  Garanta seu ingresso
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div key="info" className="w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <H5Oferta o={oferta} reduce={reduce} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-4 right-4 z-10 sm:bottom-8 sm:right-8">
        <Button size="sm" variant="ghost" onClick={toggle} aria-pressed={!playing} className="text-ss-white/80">
          {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
        </Button>
      </div>
    </div>
  );
}

export function H5() {
  return (
    <Experience
      code="H5"
      title="Contador de 10 anos que vira logo e oferta"
      description="Aftermovie com máscara azul da marca. O contador vai de 1 a 10 anos, vira a assinatura com o slogan e o botão Garanta seu ingresso; depois entram o título à esquerda e o card de preço com contagem regressiva à direita."
      tags={["Hero", "Sequência", "Vídeo"]}
      cost="Médio"
      stageClassName="!bg-ss-navy"
    >
      {(k) => <H5Stage key={k} />}
    </Experience>
  );
}
