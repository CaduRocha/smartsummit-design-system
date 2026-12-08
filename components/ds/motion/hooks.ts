"use client";

/**
 * MotionHooks — ponte entre presets, nível de movimento e componentes React.
 *
 *   const r = usePreset(revealUp, { distance: "xl" });          // toca ao entrar na tela
 *   <div {...r.bind}>…</div>
 *   r.replay();                                                  // reconstrói e toca de novo
 *
 *   const mag = useMagnetic();  <motion.button ref={mag.ref} style={mag.style}>
 *   const spot = useSpotlight(); <div ref={spot.ref} className="ss-spotlight">
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { useMotionSettings } from "./MotionProvider";
import type { Preset } from "./presets";
import { spring } from "./tokens";

export type PresetOptions = {
  /** mount: ao montar · scroll: ao entrar na tela (padrão) · manual: só com play()/replay() */
  on?: "mount" | "scroll" | "manual";
  /** posição do ScrollTrigger (padrão "top 85%") */
  start?: string;
};

export function usePreset<P, T extends HTMLElement = HTMLDivElement>(preset: Preset<P>, params: Partial<P> = {}, opts: PresetOptions = {}) {
  const ref = useRef<T>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const { level } = useMotionSettings();
  const [nonce, setNonce] = useState(0);
  const on = opts.on ?? "scroll";
  const key = JSON.stringify(params, (_k, v) => (typeof v === "function" ? undefined : v));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      el.removeAttribute("data-done");
      if (level === "reduced") {
        el.setAttribute("data-done", "");
        return;
      }
      const t = preset.build(el, { ...preset.defaults, ...params } as P, { level });
      tl.current = t;
      if (preset.kind === "scrub" || preset.kind === "loop") return;
      const own = t.eventCallback("onComplete") as (() => void) | undefined;
      t.eventCallback("onComplete", () => {
        own?.();
        el.setAttribute("data-done", "");
      });
      if (nonce > 0 || on === "mount") t.play();
      else if (on === "scroll") ScrollTrigger.create({ trigger: el, start: opts.start ?? "top 85%", once: true, onEnter: () => t.play() });
      else t.pause(0); // manual: espera play()
    },
    { dependencies: [level, key, nonce, on], revertOnUpdate: true },
  );

  const replay = useCallback(() => setNonce((n) => n + 1), []);
  const play = useCallback(() => tl.current?.restart(), []);
  return { ref, replay, play, timeline: tl, bind: { ref, "data-ss-preset": preset.name } as const };
}

/* -------------------------------------------------------- magnetic-hover */
/** Puxa o elemento em direção ao cursor (só em full; no toque fica parado). */
export function useMagnetic<T extends HTMLElement = HTMLButtonElement>({ strength = 0.3, max = 14 } = {}) {
  const ref = useRef<T>(null);
  const { level, system } = useMotionSettings();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, spring.magnetic);
  const y = useSpring(my, spring.magnetic);
  const active = level === "full" && !system.coarse;

  useEffect(() => {
    const el = ref.current;
    if (!el || !active) {
      mx.set(0);
      my.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const clamp = gsap.utils.clamp(-max, max);
      mx.set(clamp((e.clientX - (b.left + b.width / 2)) * strength));
      my.set(clamp((e.clientY - (b.top + b.height / 2)) * strength));
    };
    const leave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [active, strength, max, mx, my]);

  return { ref, style: { x, y } };
}

/* ------------------------------------------------------ spotlight-follow */
/**
 * Luz que segue o ponteiro. Escreve --sx/--sy no elemento (sem re-render);
 * a classe .ss-spotlight desenha a luz. No toque, a luz fica centralizada.
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const { level, system } = useMotionSettings();
  useEffect(() => {
    const el = ref.current;
    if (!el || level === "reduced" || system.coarse) return;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - b.left}px`);
      el.style.setProperty("--sy", `${e.clientY - b.top}px`);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [level, system.coarse]);
  return { ref };
}
