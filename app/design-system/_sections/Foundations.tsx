"use client";

import Image from "next/image";
import { useState } from "react";
import { asset, elements, iconMasks, type IconName } from "@/lib/ds/assets";
import { colors, typeScale } from "@/lib/ds/tokens";
import { contrast, grade } from "@/lib/ds/contrast";
import { cn } from "@/lib/ds/cn";
import { Badge, BrandLogo, Icon, Container, ScrollReveal, ScrollRevealItem, SectionHeading, Surface } from "@/components/ds";

/* ============================== 1. Brand Identity ============================== */
const logoTiles = [
  { variant: "horizontal", surface: "light", label: "Horizontal · fundos claros", priority: true, span: "md:col-span-2" },
  { variant: "horizontal", surface: "dark", label: "Horizontal · fundos escuros", priority: true, span: "md:col-span-2" },
  { variant: "vertical", surface: "light", label: "Vertical · fundos claros", priority: true, span: "" },
  { variant: "vertical", surface: "dark", label: "Vertical · fundos escuros", priority: true, span: "" },
  { variant: "reduzida", surface: "dark", label: "Reduzida · fundos escuros", priority: false, span: "md:col-span-2" },
] as const;

const donts = [
  "Inverter a posição do ano",
  "Alterar a cor do logotipo",
  "Aumentar o espaço entre o logo e o ano",
  "Alterar o tamanho da seta em relação ao logotipo",
  "Alterar a tipografia",
  "Aplicar sombra",
  "Aplicar outline",
  "Distorcer a marca",
];

const elementTiles = [
  { src: elements.patternBoxV1, label: "Pattern (box) v.1", w: 271 },
  { src: elements.patternBoxV2, label: "Pattern (box) v.2", w: 271 },
  { src: elements.alvoV1, label: "Alvo v.1", w: 271 },
  { src: elements.alvoV2, label: "Alvo v.2", w: 271 },
  { src: elements.setaRoxo, label: "Seta v.2 · roxo", w: 271 },
  { src: elements.setaNavy, label: "Seta v.2 · navy", w: 271 },
];
const wideTiles = [
  { src: elements.conexao, label: "Conexão" },
  { src: elements.patternLivreV1, label: "Pattern (largura livre) v.1" },
  { src: elements.patternLivreV2, label: "Pattern (largura livre) v.2" },
];

export function BrandIdentity() {
  return (
    <Surface id="brand-identity" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="brand-identity-h"
          eyebrow="Fundamentos"
          title="A assinatura especial de **10 anos** vem primeiro."
          description="Arquivos oficiais, aplicados sem alteração. A versão do logo é escolhida pelo fundo; o componente BrandLogo só controla a largura e mantém a proporção do arquivo."
        />
        <ScrollReveal className="grid grid-cols-1 gap-px bg-[var(--ss-line)] sm:grid-cols-2 md:grid-cols-4">
          {logoTiles.map((t) => (
            <ScrollRevealItem
              key={t.label}
              className={cn(
                "flex min-h-56 flex-col justify-between gap-8 p-6 sm:p-8",
                t.surface === "dark" ? "ss-surface-dark" : "ss-surface-light",
                t.span,
                t.variant === "vertical" && "sm:col-span-1 md:col-span-2",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-ss-caption text-[var(--ss-fg-muted)]">{t.label}</span>
                {t.priority ? <Badge tone="green">Uso prioritário</Badge> : null}
              </div>
              <div className="flex flex-1 items-center justify-center py-4">
                {t.variant === "reduzida" ? (
                  <BrandLogo variant="reduzida" surface="dark" width={84} />
                ) : (
                  <BrandLogo variant={t.variant} surface={t.surface} width={t.variant === "horizontal" ? 420 : 340} />
                )}
              </div>
            </ScrollRevealItem>
          ))}
          <ScrollRevealItem className="ss-surface-mist flex min-h-56 md:col-span-2 flex-col justify-between gap-4 p-6 sm:p-8">
            <span className="text-ss-caption text-[var(--ss-fg-muted)]">Reduzida · fundos claros</span>
            <p className="text-ss-small">
              Arquivo oficial pendente. O componente não oferece esta combinação até o arquivo ser entregue.
            </p>
            <Badge tone="outline">Asset pendente</Badge>
          </ScrollRevealItem>
        </ScrollReveal>

        <div className="grid gap-ss-stack lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-4">
            <h3 className="text-ss-h2">Usos incorretos</h3>
            <p className="text-ss-body text-[var(--ss-fg-muted)]">
              Listados em texto de propósito: não geramos versões alteradas do logotipo, nem como exemplo.
            </p>
            <ul className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-2">
              {donts.map((d) => (
                <li key={d} className="flex items-start gap-3 bg-ss-white p-4 text-ss-small">
                  <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center bg-ss-navy text-[11px] font-semibold text-ss-white">
                    ✕
                  </span>
                  <span>
                    <span className="sr-only">Não: </span>
                    {d}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-ss-h2">Elementos</h3>
            <p className="text-ss-body text-[var(--ss-fg-muted)]">
              Pattern, Alvo, Conexão e Seta em proporção original. Use com cautela, priorizando a harmonia do conteúdo.
            </p>
            <ScrollReveal className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {elementTiles.map((e) => (
                <ScrollRevealItem key={e.label} className="flex flex-col gap-2">
                  <Image src={asset(e.src)} alt={e.label} width={271} height={271} className="aspect-square w-full" />
                  <span className="text-ss-caption text-[var(--ss-fg-muted)]">{e.label}</span>
                </ScrollRevealItem>
              ))}
            </ScrollReveal>
            <div className="grid gap-2 sm:grid-cols-3">
              {wideTiles.map((e) => (
                <figure key={e.label} className="flex flex-col gap-2">
                  <Image src={asset(e.src)} alt={e.label} width={812} height={271} className="w-full" />
                  <figcaption className="text-ss-caption text-[var(--ss-fg-muted)]">{e.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {(Object.keys(iconMasks) as IconName[]).map((k) => (
                <figure key={k} className="flex flex-col items-center gap-1">
                  <span className="flex size-16 items-center justify-center border border-[var(--ss-line)] p-3">
                    <Icon name={k} tone="purple" className="size-full" />
                  </span>
                  <figcaption className="text-ss-caption capitalize text-[var(--ss-fg-muted)]">{k}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 2. Color System ============================== */
const H = Object.fromEntries(colors.map((c) => [c.name, c.hex])) as Record<(typeof colors)[number]["name"], string>;
const pairs = [
  { fg: H.Navy, bg: H.White, label: "Navy sobre branco" },
  { fg: H.Purple, bg: H.White, label: "Roxo sobre branco" },
  { fg: H.White, bg: H.Navy, label: "Branco sobre navy" },
  { fg: H.Green, bg: H.Navy, label: "Verde sobre navy" },
  { fg: H.White, bg: H.Purple, label: "Branco sobre roxo" },
  { fg: H.Navy, bg: H.Green, label: "Navy sobre verde" },
  { fg: H.Green, bg: H.White, label: "Verde sobre branco" },
  { fg: H.White, bg: H.Green, label: "Branco sobre verde" },
];

export function ColorSystem() {
  return (
    <Surface id="color-system" tone="mist">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="color-system-h"
          eyebrow="Fundamentos"
          title="Quatro cores. O **verde** só aparece em destaque."
          description="Navy sustenta, roxo apoia, verde destaca, branco respira. Os tons de interface (mist, haze) são misturas das cores oficiais, não cores novas."
        />
        <ScrollReveal className="grid grid-cols-1 gap-px bg-[var(--ss-line)] sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((c) => {
            const dark = c.name === "Navy" || c.name === "Purple";
            const rgb = c.hex.match(/[0-9a-f]{2}/g)!.map((h) => parseInt(h, 16)).join(", ");
            return (
              <ScrollRevealItem key={c.name} className="flex flex-col bg-ss-white">
                <div
                  className={cn("flex aspect-[4/3] flex-col justify-between p-6", dark ? "text-ss-white" : "text-ss-navy", c.name === "White" && "border-b border-[var(--ss-line)]")}
                  style={{ backgroundColor: `var(${c.token})` }}
                >
                  <span className="text-ss-h2 font-semibold">{c.name}</span>
                  <span className="text-ss-small">{c.token}</span>
                </div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 p-6 text-ss-small">
                  <dt className="text-[var(--ss-fg-muted)]">Hex</dt>
                  <dd className="font-semibold">{c.hex.toUpperCase()}</dd>
                  <dt className="text-[var(--ss-fg-muted)]">RGB</dt>
                  <dd>{rgb}</dd>
                  <dt className="text-[var(--ss-fg-muted)]">Impressão</dt>
                  <dd>{c.print}</dd>
                </dl>
                <p className="px-6 pb-6 text-ss-small text-[var(--ss-fg-muted)]">{c.role}</p>
              </ScrollRevealItem>
            );
          })}
        </ScrollReveal>

        <div className="grid gap-ss-stack lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <h3 className="mb-4 text-ss-h2">Contraste</h3>
            <ul className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-2">
              {pairs.map((p) => {
                const r = contrast(p.fg, p.bg);
                const g = grade(r);
                const fail = r < 4.5;
                return (
                  <li key={p.label} className="flex items-center gap-4 bg-ss-white p-4">
                    <span
                      className="flex size-14 shrink-0 items-center justify-center text-ss-h3 font-semibold"
                      style={{ color: p.fg, backgroundColor: p.bg, boxShadow: "inset 0 0 0 1px var(--ss-line)" }}
                      aria-hidden
                    >
                      Aa
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="text-ss-small font-semibold">{p.label}</span>
                      <span className="text-ss-caption text-[var(--ss-fg-muted)]">
                        {r.toFixed(2)}:1 · {g}
                      </span>
                    </span>
                    <Badge tone={fail ? "outline" : "navy"}>{fail ? "Só elementos" : "Texto"}</Badge>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-ss-h2">Regras do verde</h3>
            <ul className="flex flex-col gap-3 text-ss-body">
              <li className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-0.5 w-5 shrink-0 bg-ss-green" />
                Palavras em destaque, botões, contornos e indicadores.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-0.5 w-5 shrink-0 bg-ss-green" />
                Texto verde só em fundos escuros. Em fundo branco o contraste é de {contrast(H.Green, H.White).toFixed(2)}:1, então o
                destaque em texto passa a ser o roxo em SemiBold.
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-0.5 w-5 shrink-0 bg-ss-green" />
                Botão verde leva texto navy ({contrast(H.Navy, H.Green).toFixed(1)}:1), nunca branco.
              </li>
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-px bg-[var(--ss-line)] text-ss-small">
              <div className="bg-ss-mist p-4">
                <b>Mist</b>
                <br />
                navy 4% + branco
              </div>
              <div className="bg-ss-haze p-4">
                <b>Haze</b>
                <br />
                navy 9% + branco
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 3. Typography ============================== */
export function Typography() {
  const [size, setSize] = useState(40);
  const [tracked, setTracked] = useState(true);
  return (
    <Surface id="typography" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="typography-h"
          eyebrow="Fundamentos"
          title="Lexend Exa, em **Light** e **SemiBold**."
          description="Uma família, dois pesos. Light no texto corrido, SemiBold nos destaques. Nada integralmente em caixa alta."
        />

        <div className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-2">
          <div className="ss-surface-dark flex flex-col justify-between gap-10 p-8 sm:p-10">
            <p className="text-[clamp(6rem,4rem+10vw,12rem)] leading-none">
              Aa<span className="font-semibold text-ss-green">Aa</span>
            </p>
            <div className="grid grid-cols-2 gap-6 text-ss-small">
              <div>
                <p className="text-[var(--ss-fg-muted)]">Light · 300</p>
                <p>Texto corrido e títulos</p>
              </div>
              <div>
                <p className="text-[var(--ss-fg-muted)]">SemiBold · 600</p>
                <p className="font-semibold">Destaques</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-8 bg-ss-white p-8 sm:p-10">
            <p className="text-ss-h1">
              Título em Light com <b className="text-ss-purple">destaques</b> em SemiBold
            </p>
            <p className="text-ss-body text-[var(--ss-fg-muted)]">
              Versão <b className="text-ss-navy">Light</b> no texto corrido, com <b className="text-ss-navy">destaques</b> em{" "}
              <b className="text-ss-navy">SemiBold</b>. Todos os textos levam espaçamento -80 e entrelinha igual ao tamanho da fonte mais 10.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-3">
              <span className="text-ss-small text-[var(--ss-fg-muted)]">Espaçamento</span>
              <div role="group" aria-label="Comparar espaçamento" className="inline-flex border border-[var(--ss-line)]">
                {[
                  { v: true, l: "-80 (marca)" },
                  { v: false, l: "0 (padrão da fonte)" },
                ].map((o) => (
                  <button
                    key={o.l}
                    type="button"
                    aria-pressed={tracked === o.v}
                    onClick={() => setTracked(o.v)}
                    className={cn("ss-focus h-10 px-3 text-ss-caption", tracked === o.v ? "bg-ss-navy font-semibold text-ss-white" : "hover:bg-ss-mist")}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-ss-h2" style={{ letterSpacing: tracked ? "var(--tracking-ss)" : "0" }}>
              A sua conexão com investimentos, negócios e oportunidades!
            </p>
          </div>
        </div>

        <div className="grid gap-ss-stack lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col gap-5">
            <h3 className="text-ss-h2">Entrelinha = tamanho + 10</h3>
            <p className="text-ss-body text-[var(--ss-fg-muted)]">
              O guia é diagramado no Canva, onde 1 pt equivale a 1 px de tela. Por isso a regra vira{" "}
              <code className="bg-ss-mist px-1.5 py-0.5 text-ss-small">line-height: calc(1em + 10px)</code>, aplicada em cada elemento.
            </p>
            <label htmlFor="lh" className="text-ss-small font-semibold">
              Tamanho da fonte: {size}px · entrelinha {size + 10}px
            </label>
            <input
              id="lh"
              type="range"
              min={12}
              max={96}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="ss-focus h-11 w-full accent-[var(--color-ss-purple)]"
            />
          </div>
          <div className="relative min-h-64 overflow-hidden border border-[var(--ss-line)] p-6">
            <p
              className="relative"
              style={{
                fontSize: size,
                lineHeight: `${size + 10}px`,
                backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${size + 9}px, color-mix(in oklab, var(--color-ss-green) 55%, transparent) ${size + 9}px ${size + 10}px)`,
              }}
            >
              Conexões que movem o Rio
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-ss-h2">Escala</h3>
          <ul className="border-t border-[var(--ss-line)]">
            {typeScale.map((t) => (
              <li key={t.token} className="grid items-baseline gap-2 border-b border-[var(--ss-line)] py-5 md:grid-cols-[10rem_minmax(0,1fr)_8rem]">
                <span className="text-ss-caption text-[var(--ss-fg-muted)]">
                  <b className="text-ss-navy">{t.token}</b> · {t.cls}
                </span>
                <span className={cn(t.cls, "truncate")}>{t.sample}</span>
                <span className="text-ss-caption text-[var(--ss-fg-muted)] md:text-right">{t.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Surface>
  );
}
