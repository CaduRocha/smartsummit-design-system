"use client";

import Image from "next/image";
import { asset, elements } from "@/lib/ds/assets";
import { useRef } from "react";
import { ButtonLink, Container, Elemento10, gsap, motionLevel, Parallax, PatternVivo, Reveal, Seta, TextReveal, useGSAP } from "@/components/ds";

const facts = [
  { k: "Datas", v: "4 e 5 de março de 2027" },
  { k: "Local", v: "ExpoRio Cidade Nova, Rio de Janeiro" },
  { k: "Edição", v: "Comemorativa de 10 anos" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  // saída cinematográfica: texto sobe e esmaece, palco 3D gira e se afasta conforme a rolagem
  useGSAP(
    () => {
      if (motionLevel() !== "full") return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      tl.to("[data-hero-copy]", { y: -140, opacity: 0.15, ease: "none" }, 0)
        .to("[data-hero-stage]", { y: 80, scale: 0.86, rotate: -8, opacity: 0.4, ease: "none" }, 0)
        .to("[data-hero-facts]", { y: -40, opacity: 0, ease: "none" }, 0);
    },
    { scope: root },
  );
  return (
    <section ref={root} aria-labelledby="hero-title" className="ss-surface-dark relative isolate overflow-hidden">
      {/* Pattern oficial em esteira, esmaecendo para a esquerda (uso com cautela: baixa opacidade) */}
      <PatternVivo
        rows={9}
        rowHeight={110}
        speed={22}
        className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] bg-transparent opacity-[0.2] [mask-image:linear-gradient(90deg,transparent,black_55%)] md:block"
      />

      <Container className="grid items-center gap-10 pb-12 pt-14 md:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 lg:pb-16">
        <div data-hero-copy className="flex flex-col gap-8">
          <Reveal className="flex flex-wrap items-center gap-3 text-ss-small">
            <Seta variant="trem" size="1.1rem" />
            <span className="font-semibold text-ss-green">Design System</span>
            <span className="text-[var(--ss-fg-muted)]">Smart Summit 2027</span>
          </Reveal>
          <TextReveal
            id="hero-title"
            as="h1"
            inView={false}
            delay={0.15}
            text="Dez anos conectando o Rio ao **futuro dos negócios.**"
            className="text-ss-display-xl"
          />
          <Reveal delay={0.5}>
            <p className="max-w-xl text-ss-lead text-[var(--ss-fg-muted)]">
              Tokens, componentes, movimento e superfícies da identidade comemorativa. Tudo construído sobre os arquivos
              oficiais do Guia Pocket de uso da marca.
            </p>
          </Reveal>
          <Reveal delay={0.65} className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#buttons" variant="primary" size="lg" arrow>
              Explorar componentes
            </ButtonLink>
            <ButtonLink href="#brand-identity" variant="outline" size="lg">
              Ver identidade
            </ButtonLink>
          </Reveal>
        </div>
        <div data-hero-stage className="mx-auto w-full max-w-[34rem] lg:max-w-none">
        <Parallax speed={0.08}>
          <Elemento10 />
        </Parallax>
        </div>
      </Container>

      <div data-hero-facts className="border-t border-[var(--ss-line)]">
        <Container>
          <dl className="grid grid-cols-1 divide-y divide-[var(--ss-line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {facts.map((f, i) => (
              <Reveal key={f.k} delay={0.8 + i * 0.08} className="py-5 sm:px-6 sm:first:pl-0">
                <dt className="text-ss-caption text-[var(--ss-fg-muted)]">{f.k}</dt>
                <dd className="text-ss-body font-semibold">{f.v}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
