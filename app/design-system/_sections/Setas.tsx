import type { ReactNode } from "react";
import { cn } from "@/lib/ds/cn";
import { Container, ScrollReveal, ScrollRevealItem, Seta, SectionHeading, Surface } from "@/components/ds";

function Tile({
  title,
  code,
  tone = "dark",
  span,
  children,
}: {
  title: string;
  code: string;
  tone?: "dark" | "purple" | "light";
  span?: string;
  children: ReactNode;
}) {
  const surf = { dark: "ss-surface-dark", purple: "ss-surface-purple", light: "ss-surface-light border border-[var(--ss-line)]" }[tone];
  return (
    <ScrollRevealItem className={cn("flex flex-col", span)}>
      <div className={cn("flex min-h-[14rem] flex-1 items-center justify-center overflow-hidden p-6", surf)}>{children}</div>
      <div className="flex flex-col gap-2 border border-t-0 border-[var(--ss-line)] bg-ss-white p-4 text-ss-navy">
        <h3 className="text-ss-h3 font-semibold">{title}</h3>
        <code className="overflow-x-auto bg-ss-mist px-3 py-2 text-ss-caption">{code}</code>
      </div>
    </ScrollRevealItem>
  );
}

export function Setas() {
  return (
    <Surface id="setas" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="setas-h"
          eyebrow="Fundamentos"
          title="Setas, **só exemplos**."
          description="A seta oficial em todos os usos previstos: movimentos, tamanhos, fundos e aplicações em texto, botão, lista e divisor. Todas animadas sem hover."
        />

        <ScrollReveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Tile title="Trem" code={`<Seta variant="trem" size="4rem" />`}>
            <Seta variant="trem" size="4rem" />
          </Tile>
          <Tile title="Salto" code={`<Seta variant="salto" size="4rem" />`} tone="purple">
            <Seta variant="salto" size="4rem" />
          </Tile>
          <Tile title="Pulso" code={`<Seta variant="pulso" size="4rem" />`} tone="light">
            <Seta variant="pulso" size="4rem" />
          </Tile>
          <Tile title="Tamanhos" code={`size="1.5rem" · "3rem" · "6rem"`}>
            <div className="flex items-end gap-8">
              <Seta variant="trem" count={2} size="1.5rem" />
              <Seta variant="trem" count={3} size="3rem" />
              <Seta variant="trem" count={3} size="6rem" />
            </div>
          </Tile>
          <Tile title="Quantidade" code={`count={1} · 3 · 5`} tone="purple">
            <div className="flex flex-col items-start gap-5">
              <Seta variant="trem" count={1} size="2.5rem" />
              <Seta variant="trem" count={3} size="2.5rem" />
              <Seta variant="trem" count={5} size="2.5rem" />
            </div>
          </Tile>
          <Tile title="Velocidades" code={`speed={0.6} · 1 · 2`} tone="light">
            <div className="flex flex-col items-start gap-5">
              <Seta variant="trem" size="2.5rem" speed={0.6} />
              <Seta variant="trem" size="2.5rem" speed={1} />
              <Seta variant="trem" size="2.5rem" speed={2} />
            </div>
          </Tile>
          <Tile title="Monocromática" code={`<Seta mono />  // currentColor`}>
            <div className="flex flex-col items-center gap-5 text-ss-white">
              <Seta variant="trem" mono size="2.5rem" />
              <span className="text-ss-green">
                <Seta variant="salto" mono size="2.5rem" />
              </span>
            </div>
          </Tile>
          <Tile title="Em botão" code={`<Button>Garanta seu ingresso</Button>`} tone="light">
            <span className="inline-flex h-14 items-center gap-3 bg-ss-green px-7 font-semibold text-ss-navy">
              Garanta seu ingresso
              <Seta variant="salto" mono size="1rem" />
            </span>
          </Tile>
          <Tile title="Link de texto" code={`<a>Ver programação <Seta variant="salto" /></a>`}>
            <span className="inline-flex items-center gap-3 text-ss-lead font-semibold text-ss-green">
              Ver programação
              <Seta variant="salto" mono size="1.1rem" />
            </span>
          </Tile>
          <Tile title="Marcador de lista" code={`<Seta variant="parada" size="0.9em" />`} tone="purple">
            <ul className="flex flex-col gap-3 text-ss-body text-ss-white">
              {["Dois dias de evento", "Palcos e territórios", "Networking no ExpoRio"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Seta variant="parada" size="0.9em" />
                  {t}
                </li>
              ))}
            </ul>
          </Tile>
          <Tile title="Selo de título" code={`<Seta variant="pulso" size="1em" /> Edição 10 anos`}>
            <span className="inline-flex items-center gap-3 border border-ss-white/30 px-4 py-2 text-ss-body font-semibold text-ss-white">
              <Seta variant="pulso" size="1em" />
              Edição 10 anos
            </span>
          </Tile>
          <Tile title="Canto de card" code={`<Seta variant="trem" size="1.25rem" className="absolute right-4 top-4" />`} tone="light">
            <div className="relative flex h-32 w-52 items-end bg-ss-white p-4 text-ss-navy shadow-[0_0_0_1px_var(--ss-line)]">
              <Seta variant="trem" size="1.25rem" className="absolute right-4 top-4" />
              <span className="font-semibold">Programação</span>
            </div>
          </Tile>
          <Tile title="Divisor de seção" code={`<Seta variant="trem" count={22} size="1.75rem" />`} tone="light" span="sm:col-span-2 lg:col-span-3">
            <Seta variant="trem" count={22} size="1.75rem" />
          </Tile>
        </ScrollReveal>
      </Container>
    </Surface>
  );
}
