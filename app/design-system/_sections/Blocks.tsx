"use client";

import {
  Container,
  FaixaRolagem,
  PalcoPalestrante,
  SectionHeading,
  SpeakerCarousel,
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

/* P2 · Palco do palestrante: foto no centro, nome ao lado */
export function SpeakerStageSection() {
  return (
    <Surface id="speaker-stage" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-stage-h"
          eyebrow="Componentes"
          title="Palco do **palestrante.**"
          description="Foto do palestrante (com o fundo original) no centro e o nome ao lado, em camadas que seguem o ponteiro sobre o pattern e os blocos da marca. As setas ou as teclas ← → trocam o palestrante. Nomes e cargos são placeholders."
        />
        <Api
          name="PalcoPalestrante"
          props={[
            ["palestrantes", "Palestrante[]: id, src (foto com fundo, exibida quadrada), w, h, first, last, role, category"],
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

/* Speaker Card + carrossel */
export function SpeakerCardsSection() {
  return (
    <Surface id="speaker-cards" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-cards-h"
          eyebrow="Componentes"
          title="Speaker **Card.**"
          description="Foto quadrada com o fundo original e, logo abaixo, plaquinha navy com o nome em verde e o cargo em branco. Sem efeito de hover; carrossel com as Setas oficiais na altura do meio do palestrante. Nomes e cargos ilustrativos."
        />
        <Api
          name="SpeakerCarousel"
          props={[
            ["speakers", "SpeakerSample[]: id, first, last, role (\\n quebra linha), src, w, h"],
            ["Setas", "<Seta variant=\"trem\" size=\"2.5rem\" /> nas laterais, no meio da foto; a de voltar é a mesma girada"],
            ["SpeakerCard", "o card sozinho (props s / i); grade estática com a classe t6-grid"],
          ]}
        />
      </Container>
      <div className="relative mt-6 overflow-hidden px-ss-gutter pb-16">
        <SpeakerCarousel speakers={speakerSamples} className="mx-auto max-w-[70rem]" />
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
