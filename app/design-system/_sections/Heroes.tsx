"use client";

import { Container, PalcoScroll3D, SectionHeading, Surface, Tabs } from "@/components/ds";
import { H1Stage, H2Stage } from "@/app/motion-lab/_lab/heroes";
import { H5Stage } from "@/app/motion-lab/_lab/hero10";
import { H6Stage } from "@/app/motion-lab/_lab/h6";
import { CenaCinematica } from "./CenaCinematica";

/* Heroes aprovados na Seleção final do Motion Lab. Cada aba monta o hero do zero (a animação recomeça). */
const heroes = [
  { id: "h5", label: "Contador 10 anos", block: "H5Stage", note: "Abertura da Home: vídeo com máscara azul, contador 1→10, logo com slogan e Garanta seu ingresso; termina com o título à esquerda e o card de preço com contagem regressiva.", el: <H5Stage />, tone: "bg-ss-navy" },
  { id: "h1", label: "Tipografia cinemática", block: "H1Stage", note: "Linhas em máscara e dados 3D com os elementos da marca.", el: <H1Stage />, tone: "ss-surface-dark" },
  { id: "h2", label: "Montagem em blocos", block: "H2Stage", note: "Blocos oficiais que se encaixam na grade do guia.", el: <H2Stage />, tone: "ss-surface-mist" },
  { id: "h6", label: "Linhas do caminho", block: "H6Stage", note: "Linhas do elemento Conexão desenhadas pela rolagem.", el: <H6Stage />, tone: "" },
  { id: "h7", label: "Cena cinematográfica", block: "CenaCinematica", note: "Super hero: Pattern, Conexão e Alvo estáticos em camadas; só o Selo gira. Título em máscara e CTA.", el: <CenaCinematica />, tone: "ss-surface-dark [&>[data-tag]]:!mt-0 [&>[data-tag]]:!border-0" },
  { id: "h4", label: "Palco 3D no scroll", block: "PalcoScroll3D", note: "Seção fixa: o 3D gira e as mensagens trocam com a rolagem.", el: <PalcoScroll3D headerOffset="4.125rem" />, tone: "ss-surface-dark" },
];

export function HeroesSection() {
  return (
    <Surface id="heroes" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="heroes-h"
          eyebrow="Componentes"
          title="Heroes da **seleção final.**"
          description="As seis aberturas aprovadas no Motion Lab, prontas para a Home e as páginas internas. Troque a aba para ver cada uma do início."
        />
      </Container>
      <Tabs
        label="Heroes"
        className="mt-8 [&>[role=tablist]]:px-ss-gutter"
        tabs={heroes.map((h) => ({
          id: h.id,
          label: h.label,
          content: (
            <div className="-mt-6">
              <p className="px-ss-gutter py-4 text-ss-small text-[var(--ss-fg-muted)]">
                <b className="text-ss-navy">{h.id.toUpperCase()}</b> · <code className="font-semibold text-ss-purple">{`<${h.block} />`}</code> · {h.note}
              </p>
              <div className={`relative isolate overflow-clip ${h.tone}`}>{h.el}</div>
            </div>
          ),
        }))}
      />
    </Surface>
  );
}
