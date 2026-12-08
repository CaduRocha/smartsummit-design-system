/**
 * MotionPresets — receitas GSAP parametrizáveis e reutilizáveis.
 *
 * Cada preset recebe o elemento, parâmetros (tokens ou números) e o nível de
 * movimento, e devolve uma timeline. Quem decide QUANDO tocar é o hook
 * usePreset (ao montar, ao entrar na tela ou manual). Presets de interação
 * (magnetic-hover, spotlight-follow) vivem em hooks.ts, sobre Motion for React.
 *
 * Regra: um preset anima só transform, opacity, clip-path e (em full) filter.
 */
import { gsap, ScrollTrigger, SplitText } from "./gsap";
import type { MotionLevel } from "./MotionProvider";
import {
  ambient,
  dist,
  dur,
  gEase,
  stagger as staggerT,
  type DistanceToken,
  type DurationToken,
  type EaseToken,
} from "./tokens";

type D = DurationToken | number;
type E = EaseToken;
type L = DistanceToken | number;
export type PresetEnv = { level: MotionLevel };
export type PresetKind = "trigger" | "scrub" | "loop" | "manual";

export type Preset<P> = {
  name: string;
  kind: PresetKind;
  defaults: P;
  build: (el: HTMLElement, p: P, env: PresetEnv) => gsap.core.Timeline;
};

const define = <P>(p: Preset<P>) => p;
const lite = (env: PresetEnv) => env.level !== "full";

/* ---------------------------------------------------------------- reveal-up */
export type RevealUpParams = { distance: L; duration: D; ease: E; delay: number; blur: boolean };
export const revealUp = define<RevealUpParams>({
  name: "reveal-up",
  kind: "trigger",
  defaults: { distance: "lg", duration: "dramatic", ease: "outExpo", delay: 0, blur: true },
  build(el, p, env) {
    const y = dist(p.distance) * (lite(env) ? 0.5 : 1);
    const blur = p.blur && !lite(env);
    return gsap
      .timeline({ paused: true, delay: p.delay })
      .fromTo(
        el,
        { opacity: 0, y, filter: blur ? "blur(10px)" : "none" },
        { opacity: 1, y: 0, filter: blur ? "blur(0px)" : "none", duration: dur(p.duration), ease: gEase(p.ease), clearProps: "filter" },
      );
  },
});

/* -------------------------------------------------------------- reveal-mask */
export type RevealMaskParams = { direction: "up" | "down" | "left" | "right"; duration: D; ease: E; delay: number; zoom: boolean };
const insets = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};
export const revealMask = define<RevealMaskParams>({
  name: "reveal-mask",
  kind: "trigger",
  defaults: { direction: "up", duration: "cinematic", ease: "inOut", delay: 0, zoom: true },
  build(el, p, env) {
    const d = dur(p.duration);
    const tl = gsap
      .timeline({ paused: true, delay: p.delay })
      .fromTo(el, { clipPath: insets[p.direction] }, { clipPath: "inset(0% 0% 0% 0%)", duration: d, ease: gEase(p.ease) });
    const inner = el.firstElementChild;
    if (p.zoom && inner && !lite(env)) tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: d * 1.3, ease: gEase("outExpo") }, 0);
    return tl;
  },
});

/* --------------------------------------------------------------- split-text */
export type SplitTextParams = { by: "lines" | "words" | "chars"; duration: D; ease: E; stagger?: number; delay: number; rotate: boolean };
export const splitText = define<SplitTextParams>({
  name: "split-text",
  kind: "trigger",
  defaults: { by: "lines", duration: "cinematic", ease: "outExpo", delay: 0, rotate: true },
  build(el, p, env) {
    // em lite, letras viram palavras (menos nós animados)
    const by = lite(env) && p.by === "chars" ? "words" : p.by;
    const split = SplitText.create(el, {
      type: by === "chars" ? "words,chars" : by === "words" ? "words" : "lines",
      mask: by === "chars" ? "words" : by,
      linesClass: "ss-split-line",
    });
    const parts = by === "chars" ? split.chars : by === "words" ? split.words : split.lines;
    const each = p.stagger ?? (by === "chars" ? staggerT.char : by === "words" ? staggerT.word : staggerT.line);
    return gsap
      .timeline({ paused: true, delay: p.delay, onComplete: () => split.revert() })
      .set(el, { visibility: "visible" })
      .from(parts, {
        yPercent: 115,
        rotate: p.rotate && by !== "lines" ? 6 : 0,
        transformOrigin: "0% 100%",
        duration: dur(p.duration),
        ease: gEase(p.ease),
        stagger: { each: Math.min(each, 1.2 / Math.max(1, parts.length)) },
      });
  },
});

/* ------------------------------------------------------------- stagger-grid */
export type StaggerGridParams = {
  from: "start" | "center" | "edges" | "random" | "end";
  distance: L;
  duration: D;
  ease: E;
  each: number;
  scale: boolean;
};
export const staggerGrid = define<StaggerGridParams>({
  name: "stagger-grid",
  kind: "trigger",
  defaults: { from: "start", distance: "lg", duration: "dramatic", ease: "outExpo", each: staggerT.grid, scale: true },
  build(el, p, env) {
    const items = [...el.children];
    return gsap.timeline({ paused: true }).fromTo(
      items,
      { opacity: 0, y: dist(p.distance) * (lite(env) ? 0.5 : 1), scale: p.scale ? 0.94 : 1 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: dur(p.duration),
        ease: gEase(p.ease),
        stagger: { each: p.each, from: p.from, grid: "auto" },
      },
    );
  },
});

/* ----------------------------------------------------------- parallax-layer */
export type ParallaxParams = { speed: number; axis: "x" | "y"; scrub: number };
export const parallaxLayer = define<ParallaxParams>({
  name: "parallax-layer",
  kind: "scrub",
  defaults: { speed: 0.2, axis: "y", scrub: 0.6 },
  build(el, p, env) {
    const amt = p.speed * 200 * (lite(env) ? 0.5 : 1);
    return gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: p.scrub } })
      .fromTo(el, { [p.axis]: amt }, { [p.axis]: -amt, ease: "none" });
  },
});

/* ------------------------------------------------------------ ambient-float */
export type AmbientParams = { amplitude: L; duration: number; rotate: number };
export const ambientFloat = define<AmbientParams>({
  name: "ambient-float",
  kind: "loop",
  defaults: { amplitude: "sm", duration: 12, rotate: 2 },
  build(el, p, env) {
    const a = dist(p.amplitude) * (lite(env) ? 0.5 : 1);
    const d = gsap.utils.clamp(ambient.min, ambient.max, p.duration) / 2;
    const tl = gsap
      .timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut", duration: d } })
      .to(el, { y: -a, rotate: p.rotate, x: a * 0.4 });
    // loop contínuo só roda enquanto está na tela
    ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
    return tl;
  },
});

/* --------------------------------------------------------- horizontal-story */
export type HorizontalParams = { scrub: number; snap: boolean; /** altura do header fixo, em px */ offset: number };
export const horizontalStory = define<HorizontalParams>({
  name: "horizontal-story",
  kind: "scrub",
  defaults: { scrub: 0.8, snap: false, offset: 0 },
  build(el, p, env) {
    const track = el.querySelector<HTMLElement>("[data-hs-track]");
    // lite: sem pin; o trilho rola na horizontal de forma nativa, com snap
    if (!track || lite(env)) {
      el.setAttribute("data-hs-native", "");
      return gsap.timeline();
    }
    el.removeAttribute("data-hs-native");
    const distance = () => track.scrollWidth - el.clientWidth;
    const n = track.children.length;
    return gsap
      .timeline({
        scrollTrigger: {
          trigger: el,
          start: `top ${p.offset}px`,
          end: () => `+=${distance()}`,
          pin: true,
          pinSpacing: true, // explícito: em pais flex o padrão seria false
          scrub: p.scrub,
          invalidateOnRefresh: true,
          snap: p.snap && n > 1 ? { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" } : undefined,
        },
      })
      .to(track, { x: () => -distance(), ease: "none" });
  },
});

/* ------------------------------------------------------ cinematic-transition */
export type TransitionParams = { variant: "curtain" | "zoom"; duration: D; ease: E; onMid?: () => void };
export const cinematicTransition = define<TransitionParams>({
  name: "cinematic-transition",
  kind: "manual",
  defaults: { variant: "curtain", duration: "cinematic", ease: "inOut" },
  build(el, p) {
    const d = dur(p.duration);
    const tl = gsap.timeline({ paused: true });
    if (p.variant === "zoom") {
      return tl
        .to(el, { scale: 0.94, opacity: 0, filter: "blur(8px)", duration: d * 0.45, ease: gEase("inOut") })
        .add(() => p.onMid?.())
        .fromTo(el, { scale: 1.06, opacity: 0, filter: "blur(8px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: d * 0.6, ease: gEase("outExpo"), clearProps: "filter", immediateRender: false });
    }
    // cortina: dois painéis da marca (roxo, navy) cobrem e descobrem o palco; criados uma vez e reaproveitados
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    let panels = [...el.querySelectorAll<HTMLElement>(":scope > [data-ss-curtain]")];
    if (!panels.length) {
      panels = ["var(--color-ss-purple)", "var(--color-ss-navy)"].map((bg, i) => {
        const s = document.createElement("div");
        s.setAttribute("aria-hidden", "true");
        s.setAttribute("data-ss-curtain", "");
        Object.assign(s.style, { position: "absolute", inset: "0", background: bg, zIndex: String(30 + i), transform: "scaleY(0)", pointerEvents: "none" });
        el.appendChild(s);
        return s;
      });
    }
    return tl
      .set(panels, { transformOrigin: "50% 100%", scaleY: 0 })
      .to(panels, { scaleY: 1, duration: d * 0.5, ease: gEase(p.ease), stagger: 0.08 })
      .add(() => p.onMid?.())
      .set(panels, { transformOrigin: "50% 0%" })
      .to(panels, { scaleY: 0, duration: d * 0.5, ease: gEase(p.ease), stagger: -0.08 });
  },
});

export const presets = { revealUp, revealMask, splitText, staggerGrid, parallaxLayer, ambientFloat, horizontalStory, cinematicTransition };
