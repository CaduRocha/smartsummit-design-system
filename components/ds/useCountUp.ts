"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { motionTokens as m } from "@/lib/ds/tokens";

/** Conta até o valor real quando entra na viewport. O valor final é sempre o real. */
export function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(String(target));
  useEffect(() => {
    if (!inView || reduce || target < 10) return;
    const controls = animate(0, target, {
      duration: m.duration.cinematic,
      ease: m.ease.out,
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);
  return { ref, display };
}
