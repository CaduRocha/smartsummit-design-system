"use client";

import { Fragment, useRef, type ElementType, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useIsReduced } from "./MotionProvider";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { G, gsap, prefersReduced, ScrollTrigger, useGSAP } from "./gsap";
import { usePreset } from "./hooks";
import { usePaused } from "./MotionProvider";
import { parallaxLayer } from "./presets";

/* --------------------------------------------------------------------------
   Text Reveal (GSAP) — cada letra sobe da máscara da sua palavra, com leve
   rotação e cascata. Leitores de tela recebem o texto inteiro (sr-only).
   Use **palavra** para destaques em SemiBold.
   -------------------------------------------------------------------------- */
export function TextReveal({
  text,
  as: Tag = "h2",
  className,
  highlightClassName = "font-semibold text-[var(--ss-highlight)]",
  delay = 0,
  inView = true,
  id,
}: {
  id?: string;
  text: string;
  as?: ElementType;
  className?: string;
  highlightClassName?: string;
  delay?: number;
  inView?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const plain = text.replace(/\*\*/g, "");
  let bold = false;
  const words = text.split(/\s+/).map((raw) => {
    const startBold = raw.startsWith("**");
    if (startBold) bold = true;
    const word = raw.replace(/\*\*/g, "");
    const isBold = bold;
    if (raw.endsWith("**") && (raw.length > 2 || !startBold)) bold = false;
    return { word, isBold };
  });

  useGSAP(
    () => {
      const el = ref.current!;
      const chars = el.querySelectorAll(".ss-tr-char");
      const mark = () => chars.forEach((c) => c.setAttribute("data-done", ""));
      if (prefersReduced()) return mark();
      const play = () =>
        gsap.to(chars, {
          y: 0,
          rotate: 0,
          duration: 1.15,
          ease: G.ease.out,
          stagger: { each: Math.min(G.stagger.char, 0.9 / Math.max(1, chars.length)), from: "start" },
          delay,
          onComplete: mark,
        });
      if (!inView) play();
      else ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
    },
    { dependencies: [text] },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{plain}</span>
      {words.map(({ word, isBold }, i) => (
        <Fragment key={i}>
          <span aria-hidden className={cn("ss-tr-word", isBold && highlightClassName)}>
            {[...word].map((c, k) => (
              <span key={k} className="ss-tr-char">
                {c}
              </span>
            ))}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/* --------------------------------------------------------------------------
   Parallax (GSAP ScrollTrigger, scrub) — desloca o filho conforme o scroll.
   speed 0.1–0.3 é o intervalo moderado. Desligado em reduced motion.
   -------------------------------------------------------------------------- */
export function Parallax({
  children,
  speed = 0.2,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const r = usePreset(parallaxLayer, { speed });
  return (
    <div {...r.bind} className={className}>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Spotlight — brilho que segue o ponteiro. Luz branca de baixa opacidade
   (não é degradê de marca). Inerte em toque e em reduced motion.
   -------------------------------------------------------------------------- */
export function Spotlight({
  children,
  className,
  size = 360,
  intensity = 0.14,
}: {
  children: ReactNode;
  className?: string;
  size?: number;
  intensity?: number;
}) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const reduce = useIsReduced();
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, rgb(255 255 255 / ${intensity}), transparent 70%)`;
  return (
    <div
      className={cn("group/spot relative isolate overflow-hidden", className)}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-999);
        y.set(-999);
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-[var(--duration-ss-base)] group-hover/spot:opacity-100"
        style={{ background: bg }}
      />
      {children}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Tilt — inclinação 3D ao ponteiro com profundidade por camada (TiltLayer).
   -------------------------------------------------------------------------- */
export function useTilt(max = 10) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const reduce = useIsReduced();
  const handlers = {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (reduce || e.pointerType === "touch") return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    },
    onPointerLeave: () => {
      px.set(0);
      py.set(0);
    },
  };
  return { rotateX, rotateY, sx, sy, handlers, reduce };
}

export function TiltLayer({
  children,
  depth = 0,
  sx,
  sy,
  className,
}: {
  children: ReactNode;
  depth?: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  className?: string;
}) {
  const x = useTransform(sx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(sy, [-0.5, 0.5], [-depth, depth]);
  return (
    <motion.div style={{ x, y, translateZ: depth }} className={className}>
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   Background Motion — deriva lenta de camadas decorativas. Pausa fora da
   viewport, respeita reduced motion e expõe controle de pausa (WCAG 2.2.2).
   -------------------------------------------------------------------------- */
export function BackgroundDrift({
  children,
  paused = false,
  duration = 28,
  distance = 40,
  className,
}: {
  children: ReactNode;
  paused?: boolean;
  duration?: number;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.05 });
  const reduce = useIsReduced();
  const globalPaused = usePaused();
  const run = visible && !paused && !globalPaused && !reduce;
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", className)}>
      <motion.div
        className="h-full w-full"
        animate={run ? { x: [0, distance, 0], y: [0, -distance / 2, 0] } : { x: 0, y: 0 }}
        transition={run ? { duration, ease: "easeInOut", repeat: Infinity } : { duration: m.duration.slow }}
      >
        {children}
      </motion.div>
    </div>
  );
}
