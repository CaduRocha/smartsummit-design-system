/**
 * MotionTokens — fonte única de tempo, curva, distância e cascata.
 * GSAP, Motion for React e CSS leem daqui (o CSS espelha em styles/ds-tokens.css,
 * conferido por scripts/check-tokens.mjs).
 */

/** Durações em segundos. `ambient` é um intervalo para loops lentos (8–20 s). */
export const duration = {
  instant: 0.12,
  fast: 0.22,
  normal: 0.45,
  dramatic: 0.8,
  cinematic: 1.2,
} as const;
export const ambient = { min: 8, max: 20 } as const;
export type DurationToken = keyof typeof duration;

/** Curvas: o mesmo nome para GSAP, CSS e Motion for React. */
export const ease = {
  outExpo: { gsap: "expo.out", css: "cubic-bezier(0.16, 1, 0.3, 1)", bezier: [0.16, 1, 0.3, 1] },
  out: { gsap: "power2.out", css: "cubic-bezier(0.33, 1, 0.68, 1)", bezier: [0.33, 1, 0.68, 1] },
  inOut: { gsap: "power3.inOut", css: "cubic-bezier(0.65, 0, 0.35, 1)", bezier: [0.65, 0, 0.35, 1] },
  linear: { gsap: "none", css: "linear", bezier: [0, 0, 1, 1] },
} as const;
export type EaseToken = keyof typeof ease;

/** Deslocamentos em px. */
export const distance = { sm: 12, md: 24, lg: 48, xl: 96 } as const;
export type DistanceToken = keyof typeof distance;

/** Intervalos de cascata em segundos. */
export const stagger = { char: 0.018, word: 0.05, line: 0.12, item: 0.08, grid: 0.05 } as const;
export type StaggerToken = keyof typeof stagger;

/** Molas de interação (Motion for React). */
export const spring = {
  soft: { type: "spring", stiffness: 120, damping: 20, mass: 0.6 },
  snappy: { type: "spring", stiffness: 320, damping: 26, mass: 0.5 },
  magnetic: { stiffness: 220, damping: 18, mass: 0.4 },
} as const;

export const MotionTokens = { duration, ambient, ease, distance, stagger, spring } as const;

/** Aceita token ou número cru. */
export const dur = (d: DurationToken | number) => (typeof d === "number" ? d : duration[d]);
export const dist = (d: DistanceToken | number) => (typeof d === "number" ? d : distance[d]);
export const gEase = (e: EaseToken | string) => (e in ease ? ease[e as EaseToken].gsap : e);
