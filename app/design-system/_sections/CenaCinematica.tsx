"use client";

import { useRef } from "react";
import { Alvo, ButtonLink, ConexaoViva, gsap, Mosaico, motionLevel, PatternVivo, Selo, Seta, TextReveal, useGSAP } from "@/components/ds";

/**
 * Cena cinematográfica: tipografia grande + 5 camadas de elementos oficiais animados, em profundidade.
 * Cada camada tem o seu movimento ambiente (CSS) e o seu deslocamento ligado à rolagem (GSAP scrub).
 * Propriedades separadas por camada: o ambiente anima o filho; a rolagem, o wrapper. Nada duplicado.
 */
export function CenaCinematica() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (motionLevel() !== "full") return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      tl.fromTo("[data-l=pat]", { yPercent: -10 }, { yPercent: 10, ease: "none" }, 0)
        .fromTo("[data-l=con]", { xPercent: -6 }, { xPercent: 6, ease: "none" }, 0)
        .fromTo("[data-l=selo]", { rotate: -25, scale: 0.8 }, { rotate: 25, scale: 1.12, ease: "none" }, 0)
        .fromTo("[data-l=alvo]", { scale: 0.7 }, { scale: 1.3, ease: "none" }, 0)
        .fromTo("[data-l=txt]", { yPercent: 14 }, { yPercent: -14, ease: "none" }, 0)
        .fromTo("[data-l=mos]", { yPercent: 40 }, { yPercent: -6, ease: "none" }, 0);
    },
    { scope: root },
  );
  return (
    <div ref={root} data-tag-name="Cena cinematográfica" className="ss-surface-dark relative isolate flex min-h-[44rem] items-center justify-center overflow-hidden border border-[var(--ss-line)] lg:min-h-[52rem]">
      <div data-l="pat" className="absolute inset-x-0 -inset-y-[12%] -z-30">
        <PatternVivo rows={9} rowHeight={120} speed={18} className="h-full w-full bg-transparent opacity-[0.16]" />
      </div>
      <div data-l="con" className="absolute inset-x-[-6%] top-[8%] -z-20 opacity-50">
        <ConexaoViva className="w-full" />
      </div>
      <div data-l="alvo" className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
        <Alvo size="min(60vw, 30rem)" className="opacity-20" />
      </div>
      <div data-l="selo" className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-ss-green/45">
        <Selo size="min(86vw, 44rem)" />
      </div>

      <div aria-hidden className="absolute inset-0 -z-[5] bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,color-mix(in_oklab,var(--color-ss-navy)_92%,transparent),transparent)]" />
      <div data-l="txt" className="flex max-w-5xl flex-col items-center gap-8 px-6 text-center">
        <span className="flex items-center gap-3 text-ss-small font-semibold text-ss-green">
          <Seta variant="trem" size="1.1rem" /> 4 e 5 de março de 2027 · ExpoRio
        </span>
        <h3 className="text-ss-display-xl">
          <TextReveal as="span" text="Conectando mercados." className="block sm:whitespace-nowrap" />
          <TextReveal as="span" text="**Movimentando o futuro.**" className="block sm:whitespace-nowrap" />
        </h3>
        <ButtonLink href="#buttons" variant="primary" size="lg" arrow live>
          Ver os componentes
        </ButtonLink>
      </div>

      <div data-l="mos" className="absolute inset-x-0 bottom-0 -z-0 opacity-90 [mask-image:linear-gradient(to_top,black,transparent)]">
        <Mosaico cols={12} rows={2} className="w-full" />
      </div>
    </div>
  );
}
