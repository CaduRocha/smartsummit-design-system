"use client";

/**
 * MotionProvider + MotionAccessibility
 *
 * Decide UM nível de movimento para a página e o publica em <html data-ss-motion>:
 *   full     desktop com ponteiro fino: experiência completa
 *   lite     tablet/mobile ou toque: menos camadas, sem blur, parallax pela metade
 *   reduced  prefers-reduced-motion ou simulação: conteúdo imediato, sem movimento não essencial
 *
 * Também controla: pausa global (GSAP + CSS + loops que leem usePaused) e rolagem
 * suave Lenis (opcional, desligada por padrão: não substitui a rolagem nativa).
 * Preferências do visitante ficam em localStorage (só conveniência; falha em silêncio).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { gsap, ScrollTrigger } from "./gsap";
import { SmoothScroll } from "./SmoothScroll";

export type MotionLevel = "full" | "lite" | "reduced";
export type LevelOverride = "auto" | MotionLevel;

type Prefs = { override: LevelOverride; paused: boolean; smooth: boolean };
type Ctx = Prefs & {
  level: MotionLevel;
  system: { reduced: boolean; coarse: boolean; narrow: boolean };
  setOverride: (v: LevelOverride) => void;
  setPaused: (v: boolean) => void;
  setSmooth: (v: boolean) => void;
};

export const PREFS_KEY = "ss-motion-prefs";
const DEFAULTS: Prefs = { override: "auto", paused: false, smooth: false };

const MotionCtx = createContext<Ctx>({
  ...DEFAULTS,
  level: "full",
  system: { reduced: false, coarse: false, narrow: false },
  setOverride: () => {},
  setPaused: () => {},
  setSmooth: () => {},
});

function readPrefs(): Prefs {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") };
  } catch {
    return DEFAULTS;
  }
}

function useMedia(q: string) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(q);
    setV(m.matches);
    const on = () => setV(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [q]);
  return v;
}

/** Leva tudo ao estado final: usado ao entrar em "reduced" com a página já aberta. */
function settleAll() {
  ScrollTrigger.getAll().forEach((st) => st.kill(true));
  gsap.globalTimeline.getChildren(true, true, false).forEach((t) => t.progress(1).kill());
  document.querySelectorAll("[data-ss-preset],[data-reveal],[data-sr-item],[data-fade],.ss-tr-char").forEach((el) => el.setAttribute("data-done", ""));
}

export function MotionProvider({ children, smoothOffset = 72 }: { children: ReactNode; smoothOffset?: number }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const coarse = useMedia("(pointer: coarse)");
  const narrow = useMedia("(max-width: 1023px)");

  useEffect(() => {
    setPrefs(readPrefs());
    setReady(true);
  }, []);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((p) => {
      const next = { ...p, ...patch };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const level: MotionLevel =
    reduced || prefs.override === "reduced"
      ? "reduced"
      : prefs.override !== "auto"
        ? prefs.override
        : coarse || narrow
          ? "lite"
          : "full";

  // publica o nível no <html>; ao reduzir, encerra o que estiver no meio
  useEffect(() => {
    if (!ready) return;
    const html = document.documentElement;
    const prev = html.dataset.ssMotion;
    html.dataset.ssMotion = level;
    html.classList.toggle("ss-motion", level !== "reduced");
    if (level === "reduced" && prev && prev !== "reduced") settleAll();
  }, [level, ready]);

  // pausa global: timelines GSAP + animações CSS (via atributo) + loops que leem usePaused
  useEffect(() => {
    if (!ready) return;
    const html = document.documentElement;
    const videos = [...document.querySelectorAll<HTMLVideoElement>("video[autoplay]")];
    if (prefs.paused) {
      html.dataset.ssPaused = "";
      gsap.globalTimeline.pause();
      videos.forEach((v) => v.pause());
    } else {
      delete html.dataset.ssPaused;
      gsap.globalTimeline.resume();
      videos.forEach((v) => v.isConnected && v.getBoundingClientRect().height > 0 && v.play().catch(() => {}));
    }
  }, [prefs.paused, ready]);

  // posições de rolagem: reordena e recalcula quando a página muda de altura
  // (imagens, fontes, pins), para que cada ScrollTrigger dispare no ponto certo
  useEffect(() => {
    if (!ready) return;
    let t = 0;
    const refresh = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 200);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("load", refresh);
    };
  }, [ready]);

  const value = useMemo<Ctx>(
    () => ({
      ...prefs,
      level,
      system: { reduced, coarse, narrow },
      setOverride: (override) => update({ override }),
      setPaused: (paused) => update({ paused }),
      setSmooth: (smooth) => update({ smooth }),
    }),
    [prefs, level, reduced, coarse, narrow, update],
  );

  return (
    <MotionCtx.Provider value={value}>
      <MotionConfig reducedMotion={level === "reduced" ? "always" : "never"}>
        {ready && prefs.smooth && level !== "reduced" ? <SmoothScroll offset={smoothOffset} /> : null}
        {children}
      </MotionConfig>
    </MotionCtx.Provider>
  );
}

/* ------------------------------- hooks ------------------------------- */
export const useMotionSettings = () => useContext(MotionCtx);
export const useMotionLevel = () => useContext(MotionCtx).level;
export const useIsReduced = () => useContext(MotionCtx).level === "reduced";
export const usePaused = () => useContext(MotionCtx).paused;
