"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, elements, media } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import { Alvo, Seta } from "../brand";
import { SpeakerCard, SpeakerCardDefs, glass, speakerSamples } from "../SpeakerCard";

const ease = m.ease.out;

/* ------------------------------------------------------------------
   Conteúdo: 1º parágrafo = texto oficial do PDF “Os territórios de
   conteúdo”. 2º parágrafo = rascunho editorial para revisão.
   ------------------------------------------------------------------ */
export type Terr = { id: string; n: string; title: string; color: string; icon: ReactNode; p1: string; p2: string };

const I = {
  invest: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <ellipse cx="8" cy="7" rx="5" ry="2" />
      <path d="M3 7v4c0 1.1 2.2 2 5 2s5-.9 5-2V7M3 11v4c0 1.1 2.2 2 5 2s5-.9 5-2v-4M3 15v3c0 1.1 2.2 2 5 2s5-.9 5-2v-3" />
      <circle cx="17" cy="9" r="4" />
      <path d="M17 7.5v3M15.8 8.3h1.9a.8.8 0 0 1 0 1.5h-1.4" />
    </svg>
  ),
  bag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="7" width="18" height="13" rx="1.5" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18M11 12v2h2v-2" />
    </svg>
  ),
  store: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M4 4h16l1 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" />
      <path d="M5 11v9h14v-9M9 20v-5h6v5" />
    </svg>
  ),
  cap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M10 3l1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
    </svg>
  ),
};

export const territorios: Terr[] = [
  {
    id: "investimentos",
    n: "01",
    title: "Investimentos",
    color: "var(--color-ss-terr-investimentos)",
    icon: I.invest,
    p1: "Mercados, tendências e estratégias para impulsionar o crescimento e criar oportunidades para pessoas e negócios.",
    p2: "Cenários econômicos, gestão de patrimônio e os movimentos que orientam decisões de investimento, com visão prática para investidores, assessores e empresas.",
  },
  {
    id: "empreendedorismo",
    n: "02",
    title: "Empreendedorismo e Negócios",
    color: "var(--color-ss-terr-empreendedorismo)",
    icon: I.bag,
    p1: "Novos mercados, parcerias e modelos de negócio para transformar ideias em oportunidades.",
    p2: "Estratégias de quem constrói empresas, da primeira ideia à expansão: gestão, crescimento, captação e as conexões que aceleram negócios de todos os tamanhos.",
  },
  {
    id: "marketing",
    n: "03",
    title: "Marketing e Varejo",
    color: "var(--color-ss-terr-marketing)",
    icon: I.store,
    p1: "Marcas, conteúdo, comportamento e influência em um mercado cada vez mais digital e conectado.",
    p2: "Como as marcas conquistam atenção e geram vendas: experiência do cliente, criadores de conteúdo, dados e os novos caminhos do varejo físico e digital.",
  },
  {
    id: "educacao",
    n: "04",
    title: "Educação e Performance",
    color: "var(--color-ss-terr-educacao)",
    icon: I.cap,
    p1: "Pessoas, competências e novas perspectivas para liderar transformações e preparar o futuro.",
    p2: "Liderança, alta performance e aprendizado contínuo: as habilidades que fazem diferença em carreiras e times que querem crescer com consistência.",
  },
  {
    id: "ia",
    n: "05",
    title: "IA + Inovação",
    color: "var(--color-ss-terr-ia)",
    icon: I.spark,
    p1: "Tecnologias, soluções e ideias que estão redefinindo mercados, negócios e a sociedade.",
    p2: "Inteligência artificial na prática, transformação digital e as ferramentas que já mudam a forma de trabalhar, vender e decidir, com olhar para o que vem a seguir.",
  },
];

const pool = speakerSamples;
const speakersOf = (i: number) => [0, 1, 2, 3, 4].map((k) => pool[(i + k) % pool.length]);


/* =============================== Cards de território =============================== */
function TerritoryCard({
  t,
  open,
  selected,
  colors,
  onHover,
  onSelect,
}: {
  t: Terr;
  open: boolean;
  selected: boolean;
  colors: boolean;
  onHover: (v: boolean) => void;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${t.n} ${t.title}`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      onClick={onSelect}
      className={cn(
        "ss-focus group relative flex min-h-24 shrink-0 overflow-hidden lg:shrink lg:basis-0 text-left text-ss-white transition-[flex-grow] duration-700 ease-[var(--ease-ss-in-out)] lg:h-[30rem] lg:min-w-0",
        glass,
        "ss-card-live",
        open ? "lg:grow-[3.4]" : "lg:grow",
        selected && "border-white/35",
      )}
      style={{ "--ss-live-delay": `${(parseInt(t.n, 10) || 1) * 0.7}s` } as React.CSSProperties}
    >
      {/* radar oficial sempre ligado atrás do número; Seta em trem no rodapé */}
      <Alvo respiro={false} size="7rem" className="pointer-events-none absolute -right-6 top-10 opacity-40" speed={0.8} />
      <Seta variant="trem" size="0.9rem" className="absolute bottom-4 right-5 hidden opacity-80 lg:inline-flex" />
      {/* brilho do território */}
      <span
        aria-hidden
        className="absolute -right-16 -top-16 size-64 rounded-full blur-3xl transition-opacity duration-700"
        style={{ background: colors ? t.color : "var(--color-ss-purple)", opacity: open ? 0.55 : 0.28 }}
      />
      <div className="relative flex w-full flex-col p-5 lg:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-ss-h2 font-light tabular-nums text-white/70">{t.n}</span>
          <span className="size-8 text-ss-white lg:size-9">{t.icon}</span>
        </div>

        {/* recolhido (desktop): título na vertical */}
        <span
          aria-hidden
          className={cn(
            "mt-auto hidden self-start text-ss-h3 font-semibold transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 lg:block",
            open ? "pointer-events-none absolute opacity-0" : "opacity-100",
          )}
        >
          {t.title}
        </span>

        {/* aberto */}
        <div className={cn("mt-4 lg:mt-auto", !open && "lg:hidden")}>
          <span className="block text-ss-h2 font-semibold">{t.title}</span>
          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                key="txt"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.15 }}
              >
                <div className="flex w-full max-w-[30rem] flex-col gap-3 pt-3 text-ss-body text-white/85">
                  <p>{t.p1}</p>
                  <p>{t.p2}</p>
                </div>
                <p className="mt-4 text-ss-small font-semibold text-ss-green">{selected ? "Palestrantes abaixo ↓" : "Clique para ver palestrantes"}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
      {/* linha verde-água que cresce */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0 h-1 origin-left bg-ss-green transition-transform duration-700 ease-[var(--ease-ss-out)]",
          open || selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </button>
  );
}

/* =============================== Palco =============================== */
/** Territórios em vidro → palestrantes (T6 do Motion Lab). */
export function Territorios() {
  const [hover, setHover] = useState<string | null>(null);
  const [sel, setSel] = useState<string>(territorios[0].id);
  const [colors, setColors] = useState(true);
  const openId = hover ?? sel;
  const idx = territorios.findIndex((t) => t.id === sel);
  const tSel = territorios[idx];

  return (
    <div className="relative isolate overflow-hidden px-ss-gutter py-14">
      {/* fundo: brilhos e pattern para o vidro ter o que desfocar */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 size-[28rem] rounded-full bg-ss-purple/70 blur-[120px]" />
        <div className="absolute right-0 top-1/3 size-[24rem] rounded-full blur-[120px]" style={{ background: colors ? tSel.color : "var(--color-ss-green)", opacity: 0.35 }} />
        <div className="absolute bottom-0 left-1/3 size-[26rem] rounded-full bg-ss-green/25 blur-[140px]" />
        <Image src={asset(elements.patternLivreV2)} alt="" width={812} height={271} className="absolute bottom-0 left-0 w-full opacity-[0.08]" />
        <SpeakerCardDefs />
      </div>

      <div className="mx-auto flex max-w-[84rem] flex-col gap-10">
        {/* cabeçalho (texto do PDF) */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div className="flex flex-col gap-4">
            <p className="inline-flex items-center gap-3 self-start text-ss-small">
              <span aria-hidden className="h-0.5 w-8 bg-ss-green" />
              Os territórios de conteúdo
            </p>
            <h4 className="text-ss-display">
              Diferentes <b className="text-ss-green">mercados, ideias</b> e <b className="text-ss-green">perspectivas</b>
            </h4>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="max-w-xl text-ss-lead text-white/80 lg:text-right">
              se encontram em uma programação que inspira soluções, fortalece conexões e gera oportunidades reais de negócio.
            </p>
            <label className="inline-flex cursor-pointer items-center gap-3 text-ss-small">
              <input type="checkbox" checked={colors} onChange={(e) => setColors(e.target.checked)} className="ss-focus size-5 accent-[var(--color-ss-green)]" />
              Brilho na cor de cada território
            </label>
          </div>
        </div>

        {/* 5 cards de vidro */}
        <div role="group" aria-label="Territórios" className="flex flex-col gap-3 lg:flex-row" onMouseLeave={() => setHover(null)}>
          {territorios.map((t) => (
            <TerritoryCard
              key={t.id}
              t={t}
              open={openId === t.id}
              selected={sel === t.id}
              colors={colors}
              onHover={(v) => setHover(v ? t.id : null)}
              onSelect={() => setSel(t.id)}
            />
          ))}
        </div>

        {/* palestrantes do território */}
        <section aria-live="polite" aria-label={`Palestrantes de ${tSel.title}`} className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={sel + "-h"}
              className="flex flex-wrap items-baseline justify-between gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4, ease }}
            >
              <p className="text-ss-h2">
                <span className="text-white/60">{tSel.n} · </span>
                <b>{tSel.title}</b>
              </p>
              <p className="text-ss-caption text-white/60">Amostra: fotos de referência; território e cargo ilustrativos.</p>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={sel} className="t6-grid" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              {speakersOf(idx).map((s, i) => (
                <SpeakerCard key={s.id} s={s} i={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
