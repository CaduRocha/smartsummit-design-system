"use client";

import { Alvo, ButtonLink, ConexaoViva, PatternVivo, Selo, Seta, TextReveal } from "@/components/ds";

/**
 * Cena cinematográfica: tipografia grande sobre camadas de elementos oficiais em profundidade.
 * Uma única animação contínua (o texto do Selo girando); o resto é estático para não competir
 * com o título. O título entra uma vez com máscara.
 */
export function CenaCinematica() {
  return (
    <div data-tag-name="Cena cinematográfica" className="ss-surface-dark relative isolate flex min-h-[44rem] items-center justify-center overflow-hidden border border-[var(--ss-line)] lg:min-h-[52rem]">
      <div className="ss-still absolute inset-x-0 -inset-y-[12%] -z-30">
        <PatternVivo rows={9} rowHeight={120} speed={18} className="h-full w-full bg-transparent opacity-[0.16]" />
      </div>
      <div className="ss-still absolute inset-x-[-6%] top-[8%] -z-20 opacity-50">
        <ConexaoViva className="w-full" />
      </div>
      <div className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
        <Alvo respiro={false} estatico size="min(60vw, 30rem)" className="opacity-20" />
      </div>
      <div className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-ss-green/45">
        <Selo size="min(86vw, 44rem)" />
      </div>

      <div aria-hidden className="absolute inset-0 -z-[5] bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,color-mix(in_oklab,var(--color-ss-navy)_92%,transparent),transparent)]" />
      <div className="flex max-w-5xl flex-col items-center gap-8 px-6 text-center">
        <span className="flex items-center gap-3 text-ss-small font-semibold text-ss-green">
          <Seta variant="parada" size="1.1rem" /> 4 e 5 de março de 2027 · ExpoRio
        </span>
        <h3 className="text-ss-display-xl">
          <TextReveal as="span" text="Conectando mercados." className="block sm:whitespace-nowrap" />
          <TextReveal as="span" text="**Movimentando o futuro.**" className="block sm:whitespace-nowrap" />
        </h3>
        <ButtonLink href="#buttons" variant="primary" size="lg" arrow>
          Ver os componentes
        </ButtonLink>
      </div>
    </div>
  );
}
