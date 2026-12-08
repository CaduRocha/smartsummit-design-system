"use client";

/**
 * Núcleo GSAP do Design System: registra plugins e expõe curvas e durações.
 * GSAP cuida de timelines e efeitos ligados ao scroll (ScrollTrigger);
 * Motion for React segue para layout, AnimatePresence e hovers com mola.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { duration, ease, stagger } from "./tokens";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: ease.outExpo.gsap, duration: duration.dramatic });
}

/** Atalho legado; os valores vêm de MotionTokens. */
export const G = {
  ease: { out: ease.outExpo.gsap, inOut: ease.inOut.gsap, back: "back.out(1.6)", soft: ease.out.gsap },
  dur: { fast: duration.fast, base: duration.normal, slow: duration.dramatic, cinematic: duration.cinematic },
  stagger: { char: stagger.char, word: stagger.word, item: stagger.item },
};

/** Movimento reduzido efetivo: preferência do sistema OU simulação ligada no MotionProvider. */
export const prefersReduced = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.ssMotion === "reduced");

/** Nível atual (full | lite | reduced), definido pelo MotionProvider em <html data-ss-motion>. */
export const motionLevel = (): "full" | "lite" | "reduced" => {
  if (typeof window === "undefined") return "full";
  if (prefersReduced()) return "reduced";
  return (document.documentElement.dataset.ssMotion as "full" | "lite") || "full";
};

export { gsap, ScrollTrigger, SplitText, useGSAP };
