"use client";

/**
 * Primitivas de entrada: atalhos finos sobre os presets (presets.ts) via usePreset.
 * Mantêm a API antiga; tempo, curva e distância vêm de MotionTokens.
 */
import { type HTMLAttributes } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { motionTokens as m } from "@/lib/ds/tokens";
import { usePreset } from "./hooks";
import { revealUp, staggerGrid } from "./presets";

type Div = HTMLAttributes<HTMLDivElement>;

/** Fade In — opacidade ao montar. */
export function FadeIn({ delay = 0, ...props }: Div & { delay?: number }) {
  const r = usePreset(revealUp, { distance: 0, blur: false, duration: "dramatic", ease: "out", delay }, { on: "mount" });
  return <div {...r.bind} {...props} />;
}

/** Reveal — sobe, ganha foco (blur → nítido) e aparece ao montar. */
export function Reveal({ delay = 0, distance = 32, ...props }: Div & { delay?: number; distance?: number }) {
  const r = usePreset(revealUp, { distance, delay, duration: "cinematic" }, { on: "mount" });
  return <div {...r.bind} {...props} />;
}

/**
 * Scroll Reveal — ao entrar na tela, os filhos diretos entram em cascata
 * (preset stagger-grid). Toca uma vez.
 */
export function ScrollReveal({ amount = 0.15, from = "start", ...props }: Div & { amount?: number; from?: "start" | "center" | "edges" | "random" }) {
  const r = usePreset(staggerGrid, { from }, { start: `top ${Math.round(100 - amount * 100)}%` });
  return <div {...r.bind} {...props} />;
}
/** Item de ScrollReveal (mantido por compatibilidade: qualquer filho direto já entra). */
export function ScrollRevealItem(props: Div) {
  return <div {...props} />;
}

/** Scroll Fade — sobe pouco e aparece ao entrar na tela (textos de apoio). */
export function ScrollFade({ delay = 0.15, ...props }: Div & { delay?: number }) {
  const r = usePreset(revealUp, { distance: "md", blur: false, duration: "dramatic", delay }, { start: "top 90%" });
  return <div {...r.bind} {...props} />;
}

/** Hover Interaction — elevação com mola (Motion: melhor para interações). */
export function HoverLift({ lift = 6, ...props }: HTMLMotionProps<"div"> & { lift?: number }) {
  return (
    <motion.div
      whileHover={{ y: -lift }}
      whileTap={{ y: -lift / 2, scale: 0.995 }}
      transition={m.spring.soft}
      {...props}
    />
  );
}

/** Page Transition — usada em template.tsx (remonta a cada navegação). */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: m.distance.sm }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: m.duration.slow, ease: m.ease.out }}
    >
      {children}
    </motion.div>
  );
}
