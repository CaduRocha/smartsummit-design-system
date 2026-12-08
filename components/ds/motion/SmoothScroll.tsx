"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReduced } from "./gsap";

/**
 * Rolagem suave (Lenis) sincronizada com o ScrollTrigger.
 * Desligada com movimento reduzido. Âncoras (#secao) passam pela Lenis,
 * descontando o cabeçalho fixo.
 */
export function SmoothScroll({ offset = 72 }: { offset?: number }) {
  useEffect(() => {
    if (prefersReduced()) return;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: { offset: -offset },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("ss-smooth");
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove("ss-smooth");
    };
  }, [offset]);
  return null;
}

