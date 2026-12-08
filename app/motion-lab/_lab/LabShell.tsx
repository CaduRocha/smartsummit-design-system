"use client";

import { MotionProvider } from "@/components/ds/motion/MotionProvider";
import { MotionControls } from "@/components/ds/motion/MotionControls";
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { BrandLogo, Badge, TextReveal } from "@/components/ds";
import { SelectionBar, SelectionProvider, useSelection } from "./Frame";
import { SAMPLE_NOTE } from "./data";

export type LabIndex = { group: string; id: string; codes: string[] }[];

export const index: LabIndex = [
  { group: "Hero", id: "g-hero", codes: ["H5", "H1", "H2", "H6", "H3", "H4"] },
  { group: "Palestrantes em destaque", id: "g-destaques", codes: ["P1", "P2", "P3", "P4"] },
  { group: "Território → palestrantes", id: "g-territorios", codes: ["T6", "T1", "T2", "T3", "T4", "T5"] },
  { group: "Speaker cards", id: "g-speakers", codes: ["S1", "S2", "S3", "S4", "S5"] },
  { group: "Botões", id: "g-botoes", codes: ["B1", "B2", "B3"] },
  { group: "Extras", id: "g-extras", codes: ["X1", "X2", "X3"] },
];

function Picked() {
  const { picked } = useSelection();
  return <span className="tabular-nums">{picked.length}</span>;
}

function Intro({ index, eyebrow, title, lead }: { index: LabIndex; eyebrow: string; title: string; lead: string }) {
  const raw = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && raw;
  const total = index.reduce((n, g) => n + g.codes.length, 0);
  return (
    <section className="ss-surface-dark px-ss-gutter pb-12 pt-14">
      <div className="flex max-w-4xl flex-col gap-6">
        <p className="text-ss-small text-ss-green">{eyebrow}</p>
        <TextReveal as="h1" inView={false} text={title.replace("{n}", String(total))} className="text-ss-display" />
        <p className="max-w-2xl text-ss-lead text-[var(--ss-fg-muted)]">{lead}</p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="white">{SAMPLE_NOTE}</Badge>
          <Badge tone={reduce ? "purple" : "outline"} dot>
            Seu sistema: {reduce ? "movimento reduzido" : "movimento completo"}
          </Badge>
        </div>
      </div>
      <nav aria-label="Índice de experiências" className="mt-10 grid gap-px bg-[var(--ss-line)] sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {index.map((g) => (
          <div key={g.id} className="flex flex-col gap-3 bg-ss-navy p-5">
            <a href={`#${g.id}`} className="ss-focus text-ss-small font-semibold">
              {g.group}
            </a>
            <div className="flex flex-wrap gap-1">
              {g.codes.map((c) => (
                <a key={c} href={`#${c.toLowerCase()}`} className="ss-focus inline-flex h-10 min-w-10 items-center justify-center border border-[var(--ss-line)] px-2 text-ss-caption hover:border-ss-green">
                  {c}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </section>
  );
}

export function LabShell({
  children,
  index: idx = index,
  label = "Motion Lab",
  eyebrow = "Motion Lab · Smart Summit 2027",
  title = "{n} experiências para **escolher antes de construir.**",
  storageKey,
  lead = "Teste cada uma no desktop e no celular. Marque as preferidas em “Escolher”: a lista fica salva neste navegador e pode ser copiada para aprovação.",
}: {
  children: ReactNode;
  index?: LabIndex;
  label?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  storageKey?: string;
}) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <MotionProvider>
      <MotionControls />
      <SelectionProvider storageKey={storageKey}>
        <header className="ss-surface-light sticky top-0 z-30 h-16 border-b border-[var(--ss-line)]">
          <div className="flex h-full items-center justify-between gap-4 px-ss-gutter">
            <div className="flex items-center gap-4">
              <BrandLogo surface="light" width={168} priority />
              <span aria-hidden className="hidden h-6 w-px bg-[var(--ss-line)] sm:block" />
              <span className="hidden text-ss-small sm:block">
                <b>{label}</b> · v0.1
              </span>
            </div>
            <span className="text-ss-caption text-[var(--ss-fg-muted)]">
              Escolhidas: <Picked />
            </span>
          </div>
          <motion.div aria-hidden className="ss-gradient-linear absolute inset-x-0 bottom-0 h-0.5 origin-left" style={{ scaleX: progress }} />
        </header>
        <main id="conteudo">
          <Intro index={idx} eyebrow={eyebrow} title={title} lead={lead} />
          {children}
        </main>
        <footer className="ss-surface-dark px-ss-gutter pb-32 pt-12 text-ss-caption text-[var(--ss-fg-muted)]">
          <BrandLogo variant="vertical" surface="dark" width={200} />
          <p className="mt-6">{label} v0.1 · usa os tokens e componentes do Design System. Elementos e logotipos: arquivos oficiais do Guia Pocket.</p>
        </footer>
        <SelectionBar />
      </SelectionProvider>
    </MotionProvider>
  );
}
