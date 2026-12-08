"use client";

import {
  Container,
  FaixaRolagem,
  PalcoPalestrante,
  SectionHeading,
  SpeakerCard,
  SpeakerCardDefs,
  speakerSamples,
  Surface,
  Territorios,
} from "@/components/ds";

function Api({ name, props }: { name: string; props: [string, string][] }) {
  return (
    <div className="flex flex-col gap-2 text-ss-small">
      <code className="font-semibold text-ss-purple">{`<${name} />`}</code>
      <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]">
        {props.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-semibold text-ss-navy">{k}</dt>
            <dd className="text-[var(--ss-fg-muted)]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* P2 · Palco com o nome atrás do palestrante (Seleção final do Motion Lab) */
export function SpeakerStageSection() {
  return (
    <Surface id="speaker-stage" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-stage-h"
          eyebrow="Componentes"
          title="Palco do **palestrante.**"
          description="Quatro camadas em profundidade seguindo o ponteiro: pattern, nome gigante, palestrante recortado à frente do nome e blocos da marca. As setas ou as teclas ← → trocam o palestrante. Fotos de referência; nomes e cargos são placeholders."
        />
        <Api
          name="PalcoPalestrante"
          props={[
            ["palestrantes", "Palestrante[]: id, src (recorte sem fundo), w, h, first, last, role, category"],
            ["Reduced motion", "Sem parallax; setas sem animação. No toque, sem parallax."],
          ]}
        />
      </Container>
      <div className="mt-10">
        <PalcoPalestrante />
      </div>
    </Surface>
  );
}

/* X2 · Faixa que responde à rolagem (Seleção final do Motion Lab) */
export function ScrollMarqueeSection() {
  return (
    <Surface id="scroll-marquee" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="scroll-marquee-h"
          eyebrow="Componentes"
          title="Faixa de **rolagem.**"
          description="Corre devagar sozinha, acelera com a velocidade da rolagem e inverte quando você rola para cima. Tem botão de pausa e fica parada com movimento reduzido. Role a página para testar."
        />
        <Api
          name="FaixaRolagem"
          props={[
            ["words", "string[]: palavras da faixa; as de posição ímpar ficam em verde SemiBold"],
            ["baseSpeed", "px por segundo parado (padrão 70)"],
          ]}
        />
      </Container>
      <div className="mt-10">
        <FaixaRolagem />
      </div>
    </Surface>
  );
}

/* Speaker Card de vidro (T6) */
export function SpeakerCardsSection() {
  return (
    <Surface id="speaker-cards" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-cards-h"
          eyebrow="Componentes"
          title="Speaker **Card.**"
          description="Recorte saindo do card, P&B que ganha cor no hover ou foco, nome vazado ao fundo e plaquinha de vidro com botão de compartilhar. Fotos de referência; cargos ilustrativos."
        />
        <Api
          name="SpeakerCard"
          props={[
            ["s", "SpeakerSample: id, first, last, role, src (recorte sem fundo), w, h"],
            ["i", "índice na grade (cascata de entrada)"],
            ["SpeakerCardDefs", "renderizar uma vez por página (filtro SVG de limpeza do recorte)"],
            ["Grade", "classe t6-grid: 2 colunas no mobile, 3 no tablet, 5 no desktop"],
          ]}
        />
      </Container>
      <div className="ss-surface-dark relative mt-10 overflow-hidden bg-ss-navy px-ss-gutter pb-12 pt-16">
        <div aria-hidden className="absolute -left-24 top-0 size-80 rounded-full bg-ss-purple/60 blur-[110px]" />
        <div aria-hidden className="absolute bottom-0 right-0 size-80 rounded-full bg-ss-green/25 blur-[120px]" />
        <SpeakerCardDefs />
        <div className="t6-grid relative mx-auto max-w-[84rem]">
          {speakerSamples.map((sp, i) => (
            <SpeakerCard key={sp.id} s={sp} i={i} />
          ))}
        </div>
      </div>
    </Surface>
  );
}

/* Territórios em vidro → palestrantes (T6) */
export function TerritoriesSection() {
  return (
    <Surface id="territories" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="territories-h"
          eyebrow="Componentes"
          title="Territórios de **conteúdo.**"
          description="Os cinco territórios do material oficial em cards de vidro: o card em hover ou selecionado se expande com número, título, dois parágrafos e a linha verde-água. Ao selecionar, entram os Speaker Cards daquele território."
        />
        <Api
          name="Territorios"
          props={[
            ["territorios", "dados exportados: id, n, title, color, icon, p1 (texto do PDF), p2 (rascunho editorial)"],
            ["Palestrantes", "hoje vêm de speakerSamples; no site, filtrar por território a partir do backoffice"],
          ]}
        />
      </Container>
      <div className="ss-surface-dark mt-10 bg-ss-navy">
        <Territorios />
      </div>
    </Surface>
  );
}
