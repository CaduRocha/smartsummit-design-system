"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/ds/cn";
import {
  Alvo,
  ConexaoViva,
  Container,
  Dados3D,
  Elemento10,
  Mosaico,
  PatternVivo,
  ScrollReveal,
  ScrollRevealItem,
  Seta,
  SectionHeading,
  Surface,
  useMotionSettings,
} from "@/components/ds";

function Toggle<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { id: T; label: string }[]; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex border border-[var(--ss-line)]">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className="ss-focus h-9 px-3 text-ss-caption font-semibold transition-colors aria-pressed:bg-ss-green aria-pressed:text-ss-navy hover:bg-[color-mix(in_oklab,currentColor_8%,transparent)] aria-pressed:hover:bg-ss-green"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Panel({
  title,
  note,
  code,
  tone = "dark",
  span,
  controls,
  children,
  stageClass,
}: {
  title: string;
  note: string;
  code: string;
  tone?: "dark" | "purple" | "light";
  span?: string;
  controls?: ReactNode;
  children: ReactNode;
  stageClass?: string;
}) {
  const surf = { dark: "ss-surface-dark", purple: "ss-surface-purple", light: "ss-surface-light border border-[var(--ss-line)]" }[tone];
  return (
    <ScrollRevealItem data-tag-name={title} className={cn("flex flex-col", span)}>
      <div className={cn("relative flex min-h-[20rem] flex-1 items-center justify-center overflow-hidden", surf, stageClass)}>{children}</div>
      <div className="flex flex-col gap-3 border border-t-0 border-[var(--ss-line)] bg-ss-white p-5 text-ss-navy">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-ss-h3 font-semibold">{title}</h3>
          {controls}
        </div>
        <p className="text-ss-small text-ss-navy/80">{note}</p>
        <pre tabIndex={0} aria-label={`Código de ${title}`} className="overflow-x-auto bg-ss-mist p-3 text-ss-caption text-ss-navy">
          <code>{code}</code>
        </pre>
      </div>
    </ScrollRevealItem>
  );
}

export function BrandElements() {
  const { paused, setPaused } = useMotionSettings();
  const [speed, setSpeed] = useState(1);
  const [patDir, setPatDir] = useState<"opposite" | "same">("opposite");
  const [patV, setPatV] = useState<"v1" | "v2">("v1");
  const [setaBg, setSetaBg] = useState<"dark" | "light">("dark");
  const [dados, setDados] = useState<"giro" | "queda">("giro");

  return (
    <Surface id="brand-elements" tone="light" style={{ "--ss-live-speed": speed } as CSSProperties}>
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="brand-elements-h"
          eyebrow="Fundamentos"
          title="Os elementos da marca **respiram**."
          description="Seta, Alvo, Pattern, Conexão e blocos oficiais em movimento o tempo todo, sem precisar de hover. São os arquivos do Guia Pocket (geometria medida neles), animados só com transform e opacidade."
          aside={
            <div className="flex flex-wrap items-center gap-4 text-ss-small">
              <label className="flex items-center gap-3 font-semibold">
                Velocidade {speed.toFixed(1)}×
                <input
                  type="range"
                  min={0.5}
                  max={3}
                  step={0.1}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="ss-focus w-36 accent-[var(--color-ss-purple)]"
                />
              </label>
              <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused(!paused)}
                className="ss-focus h-10 bg-ss-navy px-4 font-semibold text-ss-white aria-pressed:bg-ss-purple"
              >
                {paused ? "Retomar tudo" : "Pausar tudo"}
              </button>
            </div>
          }
        />

        <ScrollReveal className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-6">
          <Panel
            span="lg:col-span-4"
            title="Pattern em esteira"
            note="Recortes sem perdas do Pattern (largura livre). Cada faixa corre em sentido oposto à vizinha; “juntas” preserva o desenho oficial."
            code={`<PatternVivo version="${patV}" rows={4} rowHeight={84} speed={30} direction="${patDir}" />`}
            controls={
              <div className="flex flex-wrap gap-2">
                <Toggle label="Versão" value={patV} onChange={setPatV} options={[{ id: "v1", label: "v.1" }, { id: "v2", label: "v.2" }]} />
                <Toggle label="Direção" value={patDir} onChange={setPatDir} options={[{ id: "opposite", label: "Opostas" }, { id: "same", label: "Juntas" }]} />
              </div>
            }
            stageClass="p-0"
          >
            <PatternVivo version={patV} rows={4} rowHeight={84} speed={30} direction={patDir} className="w-full" />
          </Panel>

          <Panel
            span="lg:col-span-2"
            title="Seta"
            note="Chevron oficial de duas tonalidades: trem (onda), salto (sai e reentra) e pulso."
            code={`<Seta variant="trem" size="4rem" />`}
            tone={setaBg}
            controls={<Toggle label="Fundo" value={setaBg} onChange={setSetaBg} options={[{ id: "dark", label: "Escuro" }, { id: "light", label: "Claro" }]} />}
          >
            <div className="flex flex-col items-center gap-8">
              <Seta variant="trem" size="4.5rem" />
              <div className="flex items-center gap-12">
                <Seta variant="salto" size="3rem" />
                <Seta variant="pulso" size="3rem" />
              </div>
            </div>
          </Panel>

          <Panel
            span="lg:col-span-2"
            title="Alvo"
            note="Três ondas de radar, anel que respira e ponto em órbita. v.1 verde; v.2 branco sobre degradê linear."
            code={`<Alvo version="v1" size={176} />`}
            tone="dark"
          >
            <div className="flex items-center gap-8">
              <Alvo version="v1" size={150} />
              <Alvo version="v2" size={120} />
            </div>
          </Panel>

          <Panel
            span="lg:col-span-4"
            title="Conexão"
            note="Arquivo oficial com pulsos de luz que percorrem só as linhas (máscara extraída do próprio arquivo)."
            code={`<ConexaoViva />`}
            stageClass="p-0"
          >
            <ConexaoViva className="w-full" />
          </Panel>

          <Panel
            span="lg:col-span-3"
            title="Mosaico de blocos"
            note="Círculos, losangos, anel e seta do vocabulário oficial virando em onda. Determinístico: igual no servidor e no cliente."
            code={`<Mosaico cols={6} rows={4} />`}
            stageClass="p-0"
          >
            <Mosaico cols={6} rows={4} className="w-full" />
          </Panel>

          <Panel
            span="lg:col-span-3"
            title="Elemento 10 anos + Selo"
            note="O 3D oficial flutuando sobre ondas de radar, com selo de texto em órbita (caixa normal, tipografia da marca)."
            code={`<Elemento10 />   <Selo text="…" size={220} />`}
            tone="purple"
            stageClass="p-8"
          >
            <div className="w-full max-w-[22rem]">
              <Elemento10 />
            </div>
          </Panel>

          <Panel
            span="lg:col-span-6"
            title="Dados 3D · 10 anos"
            note="Os cubos do Hero “Tipografia cinemática”, com as faces oficiais (Pattern, Seta, Alvo e 10 anos). Giro: o grupo balança e cada cubo gira no próprio eixo. Queda: os cubos caem, quicam, se espalham e recomeçam."
            code={`<Dados3D variant="${dados}" />`}
            tone="dark"
            stageClass="min-h-[30rem] p-8 sm:p-12"
            controls={<Toggle label="Variação" value={dados} onChange={setDados} options={[{ id: "giro", label: "Giro" }, { id: "queda", label: "Queda" }]} />}
          >
            <div className="w-full max-w-[30rem]">
              <Dados3D key={dados} variant={dados} />
            </div>
          </Panel>
        </ScrollReveal>

        <ul className="grid gap-px bg-[var(--ss-line)] text-ss-small sm:grid-cols-3">
          {[
            ["Performance", "Só transform/opacity; pausa fora da tela (IntersectionObserver) e com “Pausar tudo”."],
            ["Acessibilidade", "Decorativos (aria-hidden). Movimento reduzido para tudo e mostra o quadro final; no modo Lite some a camada extra."],
            ["Marca", "Cores só da paleta; o logotipo nunca é animado, recolorido nem recebe efeito."],
          ].map(([k, v]) => (
            <li key={k} className="bg-ss-white p-5">
              <b>{k}:</b> {v}
            </li>
          ))}
        </ul>
        
      </Container>
    </Surface>
  );
}
