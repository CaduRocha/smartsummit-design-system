"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { BrandLogo, Button } from "@/components/ds";
import { Experience, useClientReducedMotion } from "./Frame";

/** Textos do hero (briefing de 04/12/2026). Data oficial: PRD v2.2. */
const COPY = {
  slogan: "Conectando Mercados. Movimentando o Futuro",
  edition: "A maior edição do SmartSummit",
  date: "4 e 5 de março de 2027",
  place: "RJ · ExpoRio",
};

type Phase = "count" | "logo" | "info";
const ease = [0.22, 1, 0.36, 1] as const;

export function H5Stage() {
  const reduce = useClientReducedMotion();
  const [n, setN] = useState(1);
  const [phase, setPhase] = useState<Phase>("count");
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scrollBtn = useRef<HTMLButtonElement>(null);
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
      if (scrollBtn.current) scrollBtn.current.style.opacity = String(Math.max(0, 1 - 4 * pr));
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
  const goNext = () => {
    const next = root.current?.closest("article")?.nextElementSibling;
    next?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={root} className="relative isolate h-[calc(100dvh-4rem)] min-h-[560px] overflow-hidden bg-black text-ss-white">
      {/* vídeo em P&B + véu escuro + vinheta */}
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
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/70" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,black_95%)]" />
      <div aria-hidden data-h5-shade="" className="h5-shade" />

      <h4 className="sr-only">
        Smart Summit 2027, 10 anos. {COPY.slogan}. {COPY.edition}. {COPY.date}, {COPY.place}.
      </h4>

      {/* centro: contador → logo */}
      <div ref={stage} className="h5-stage absolute inset-0 flex items-center justify-center px-6">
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
          ) : (
            <motion.div
              key="logo"
              className="flex w-full max-w-4xl flex-col items-center gap-8 text-center"
              initial={{ opacity: 0, scale: 0.92, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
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
                <Button variant="primary" size="lg" arrow onClick={goNext}>
                  Garanta seu ingresso
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* cantos e convite à rolagem: fade */}
      <AnimatePresence>
        {phase === "info" ? (
          <>
            <motion.p
              key="ed"
              aria-hidden
              className="absolute bottom-6 left-6 max-w-[14rem] text-ss-h3 sm:bottom-10 sm:left-10 sm:max-w-none sm:text-ss-h2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, ease }}
            >
              A maior edição do <b>SmartSummit</b>
            </motion.p>
            <motion.p
              key="dt"
              aria-hidden
              className="absolute right-6 top-6 text-right text-ss-small sm:right-10 sm:top-10 sm:text-ss-lead"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, ease, delay: 1.2 }}
            >
              <b className="block text-ss-green">{COPY.date}</b>
              {COPY.place}
            </motion.p>
            <motion.div key="sc" className="h5-scroll" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 2.4 }}>
              <button type="button" ref={scrollBtn} onClick={goNext} className="ss-focus h5-scroll-btn" aria-label="Rolar para a próxima seção">
                <span className="h5-scroll-label">Role para descobrir</span>
                <span className="h5-scroll-el" aria-hidden>
                  <img src={asset(elements.setaRoxo)} alt="" draggable={false} className="h5-scroll-echo" />
                  <img src={asset(elements.setaRoxo)} alt="" draggable={false} className="h5-scroll-main" />
                </span>
              </button>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>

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
      title="Contador de 10 anos que vira logo"
      description="Tela cheia em preto com o aftermovie em P&B sob véu escuro. O contador vai de 1 a 10 anos acelerando e desacelerando no final, o 10 se transforma na assinatura de 10 anos com o slogan, e os cantos surgem em fade."
      tags={["Hero", "Sequência", "Vídeo"]}
      cost="Médio"
      stageClassName="!bg-black"
    >
      {(k) => <H5Stage key={k} />}
    </Experience>
  );
}
