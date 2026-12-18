"use client";

import { useState } from "react";
import { asset } from "@/lib/ds/assets";

import {
  Container,
  FaixaRolagem,
  PalcoPalestrante,
  SectionHeading,
  SpeakerCarousel,
  SpeakerShare,
  speakerShareSizes,
  type SpeakerShareFormato,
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

/* P2 · Top Speaker: degradê da marca, foto no centro, nome ao lado e cubos em profundidade */
export function SpeakerStageSection() {
  return (
    <Surface id="speaker-stage" tone="light" className="!pb-0">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-stage-h"
          eyebrow="Componentes"
          title="Top **speaker.**"
          description="Degradê da marca, foto do palestrante no centro e o nome ao lado. Cubos da marca flutuam em profundidade (os grandes desfocados, perto da câmera) e seguem o ponteiro. Os chevrons verdes ou as teclas ← → trocam o palestrante. Nomes e cargos são placeholders."
        />
        <Api
          name="PalcoPalestrante"
          props={[
            ["palestrantes", "Palestrante[]: id, src (foto com fundo, exibida quadrada), w, h, first, last, role (\\n quebra linha), category"],
            ["Reduced motion", "Sem parallax e cubos parados. No toque, sem parallax."],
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
  const [comFundo, setComFundo] = useState(false);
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
            ["Setas", "<Seta variant=\"trem\" count={1} size=\"2.5rem\" /> nas laterais, no meio da foto; a de voltar é a mesma girada"],
            ["fundo", "false (padrão) · true: degradê da marca do Top Speaker atrás do carrossel, sem elementos"],
            ["SpeakerCard", "o card sozinho (props s / i); grade estática com a classe t6-grid"],
          ]}
        />
      </Container>
      <Container className="mt-6">
        <div role="group" aria-label="Fundo do carrossel" className="inline-flex border border-[var(--ss-line)]">
          {([[false, "Sem fundo"], [true, "Com fundo degradê"]] as const).map(([v, l]) => (
            <button
              key={l}
              type="button"
              aria-pressed={comFundo === v}
              onClick={() => setComFundo(v)}
              className="ss-focus h-9 px-3 text-ss-caption font-semibold transition-colors aria-pressed:bg-ss-green aria-pressed:text-ss-navy"
            >
              {l}
            </button>
          ))}
        </div>
      </Container>
      <div className={comFundo ? "relative mt-6 overflow-hidden pb-16" : "relative mt-6 overflow-hidden px-ss-gutter pb-16"}>
        <SpeakerCarousel speakers={speakerSamples} fundo={comFundo} className={comFundo ? "" : "mx-auto max-w-[70rem]"} />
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

/* Speaker Shared · artes "Palestrante confirmado" para redes sociais (nome, cargo e foto dinâmicos) */
const formatos: { k: SpeakerShareFormato; label: string }[] = [
  { k: "feed", label: "Feed" },
  { k: "retrato", label: "Retrato" },
  { k: "story", label: "Story" },
];

export function SpeakerSharedSection() {
  const [nome, setNome] = useState("Juliane Rodrigues Rodrigues");
  const [cargo, setCargo] = useState("Diretora de Arte, UX designer,\nformada pela UFF Niterói\ne Gestora da Smart Store");
  const [fotoId, setFotoId] = useState(speakerSamples[5].id);
  const foto = speakerSamples.find((s) => s.id === fotoId) ?? speakerSamples[0];
  const field = "ss-focus w-full border border-[var(--ss-line)] bg-ss-white px-3 py-2 text-ss-body text-ss-navy";
  return (
    <Surface id="speaker-shared" tone="mist">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="speaker-shared-h"
          eyebrow="Componentes"
          title="Speaker **Shared.**"
          description="Artes de “Palestrante confirmado” para divulgação: feed, retrato e story no tamanho real (1080 px), com nome, cargo e foto vindos do cadastro. Edite os campos para testar."
        />
        <Api
          name="SpeakerShare"
          props={[
            ["formato", "\"feed\" (1080×1080) · \"retrato\" (1080×1350) · \"story\" (1080×1920)"],
            ["nome / cargo", "texto dinâmico; o cargo aceita \\n para quebrar linha (até 3 linhas)"],
            ["foto", "{ src, w, h } com o fundo original; preenche a área em L, ancorada no topo"],
            ["dias / mes", "data do selo roxo (padrão “04 e 05” / “de março”)"],
            ["SpeakerShareArt", "a mesma arte sem escala, em 1080 px, para exportar como imagem"],
          ]}
        />
        <div className="grid gap-4 bg-ss-white p-6 sm:grid-cols-[1fr_1fr_auto] sm:p-8">
          <label className="flex flex-col gap-1 text-ss-small font-semibold text-ss-navy">
            Nome
            <input className={field} value={nome} maxLength={60} onChange={(e) => setNome(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1 text-ss-small font-semibold text-ss-navy">
            Cargo (Enter quebra a linha)
            <textarea className={field} rows={3} value={cargo} maxLength={140} onChange={(e) => setCargo(e.target.value)} />
          </label>
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 text-ss-small font-semibold text-ss-navy">Foto</legend>
            <div className="flex flex-wrap gap-2">
              {speakerSamples.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === fotoId}
                  aria-label={`Foto ${i + 1}`}
                  onClick={() => setFotoId(s.id)}
                  className={`ss-focus size-12 overflow-hidden border-2 ${s.id === fotoId ? "border-ss-green" : "border-transparent"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(s.src)} alt="" className="size-full object-cover object-top" />
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-[1fr_0.8fr_0.5625fr]">
          {formatos.map((f) => (
            <figure key={f.k} className="flex flex-col gap-2">
              <SpeakerShare formato={f.k} nome={nome} cargo={cargo} foto={foto} className="shadow-[0_20px_40px_-24px_rgba(0,0,73,0.5)]" />
              <figcaption className="text-ss-small text-[var(--ss-fg-muted)]">
                <b className="text-ss-navy">{f.label}</b> · {speakerShareSizes[f.k]} ·{" "}
                <code className="font-semibold text-ss-purple">{`<SpeakerShare formato="${f.k}" />`}</code>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Surface>
  );
}
