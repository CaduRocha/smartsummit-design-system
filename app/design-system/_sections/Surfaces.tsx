"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {  } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { asset, elements, media } from "@/lib/ds/assets";
import {
  Alvo,
  ConexaoViva,
  Mosaico,
  PatternVivo,
  Seta,
  BackgroundDrift,
  Badge,
  BrandLogo,
  Button,
  ButtonLink,
  Container,
  Parallax,
  ScrollReveal,
  ScrollRevealItem,
  SectionHeading,
  Spotlight,
  Surface,
} from "@/components/ds";

/** Título em degradê de forma livre — permitido somente sobre fundo branco. */
function FreeformTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={className}
      style={{
        backgroundImage: `url(${asset(elements.gradienteFormaLivre)})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {children}
    </span>
  );
}

/* ============================== 8. Light Surfaces ============================== */
export function LightSurfaces() {
  return (
    <Surface id="light-surfaces" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="light-surfaces-h"
          eyebrow="Superfícies"
          title="Superfície clara, **versão com blocos**."
          description="Composição inspirada no exemplo de uso do guia: grade de blocos com os elementos oficiais e respiro branco."
        />
        <ScrollReveal className="grid grid-cols-2 border border-[var(--ss-line)] md:grid-cols-4">
          <ScrollRevealItem className="col-span-2 flex flex-col justify-between gap-6 p-6 sm:p-10 md:row-span-2">
            <p className="text-ss-small text-[var(--ss-fg-muted)]">Investimentos, negócios e oportunidades!</p>
            <h3 className="text-ss-display font-semibold">
              <FreeformTitle>Dez anos de Smart Summit</FreeformTitle>
            </h3>
            <ButtonLink href="#light-surfaces" variant="solid" arrow className="self-start">
              Conheça o evento
            </ButtonLink>
          </ScrollRevealItem>
          <ScrollRevealItem>
            <Image src={asset(elements.setaRoxo)} alt="" width={271} height={271} className="aspect-square w-full" />
          </ScrollRevealItem>
          <ScrollRevealItem>
            <Image src={asset(elements.alvoV2)} alt="" width={271} height={271} className="aspect-square w-full" />
          </ScrollRevealItem>
          <ScrollRevealItem className="col-span-2">
            <Image src={asset(elements.conexao)} alt="" width={812} height={271} className="h-full w-full object-cover" />
          </ScrollRevealItem>
          <ScrollRevealItem className="col-span-2 flex items-center p-6 sm:p-10 md:col-span-1">
            <p className="text-ss-h3">
              <b>4 e 5</b> de março
              <br />
              <span className="text-ss-small text-[var(--ss-fg-muted)]">ExpoRio Cidade Nova</span>
            </p>
          </ScrollRevealItem>
          <ScrollRevealItem className="hidden items-center justify-center p-6 md:flex">
            <BrandLogo variant="vertical" surface="light" width={200} />
          </ScrollRevealItem>
          <ScrollRevealItem className="col-span-2">
            <Image src={asset(elements.patternLivreV2)} alt="" width={812} height={271} className="h-full w-full object-cover" />
          </ScrollRevealItem>
        </ScrollReveal>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { cls: "ss-surface-light border border-[var(--ss-line)]", name: "Light", use: "Padrão de leitura" },
            { cls: "ss-surface-mist", name: "Mist", use: "Alternância de seções" },
            { cls: "bg-ss-haze text-ss-navy", name: "Haze", use: "Áreas de apoio, desabilitados" },
          ].map((s) => (
            <div key={s.name} className={`${s.cls} flex h-36 flex-col justify-between p-6`}>
              <b className="text-ss-h3">{s.name}</b>
              <span className="text-ss-small">{s.use}</span>
            </div>
          ))}
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 9. Dark Surfaces ============================== */
export function DarkSurfaces() {
  return (
    <Surface id="dark-surfaces" tone="dark" className="overflow-hidden">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="dark-surfaces-h"
          eyebrow="Superfícies"
          title="No escuro, o **verde** ganha voz."
          description="Navy como palco, roxo como bloco de apoio, fotos reais da edição de 2025 com camada navy para manter a leitura."
        />
        <div className="grid gap-4 md:grid-cols-6 md:grid-rows-[16rem_16rem]">
          <figure className="relative min-h-72 overflow-hidden md:col-span-4 md:row-span-2">
            <Parallax speed={0.12} className="absolute -inset-y-16 inset-x-0">
              <Image src={asset(media.auditorio)} alt="Plateia no auditório do Smart Summit 2025" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
            </Parallax>
            <div aria-hidden className="absolute inset-0 bg-ss-navy/45" />
            <figcaption className="absolute bottom-0 left-0 bg-ss-navy px-4 py-2 text-ss-caption">Smart Summit 2025</figcaption>
          </figure>
          <div className="ss-surface-purple relative flex flex-col justify-between gap-6 overflow-hidden p-6 md:col-span-2">
            <p className="flex items-center gap-3 text-ss-small text-[var(--ss-fg-muted)]">
              <Seta variant="trem" size="1rem" />
              Bloco roxo
            </p>
            <p className="text-ss-h2">
              A sua conexão com <b className="text-ss-green">investimentos</b>, negócios e oportunidades.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 border border-[var(--ss-line)] p-6 md:col-span-2">
            <BrandLogo variant="vertical" surface="dark" width={220} />
            <Button variant="primary" arrow className="self-start">
              Garanta seu ingresso
            </Button>
          </div>
        </div>
        <ScrollReveal className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { src: media.palcoLuzes, alt: "Painel no palco com efeitos de luz" },
            { src: media.plateiaCelulares, alt: "Participantes filmando o palco" },
            { src: media.painelEconomia, alt: "Painel sobre a economia do Rio" },
            { src: media.plateia, alt: "Público atento a uma palestra" },
          ].map((p) => (
            <ScrollRevealItem key={p.src} className="group/ph relative aspect-[4/5] overflow-hidden">
              <Image src={asset(p.src)} alt={p.alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover transition-transform duration-[var(--duration-ss-slow)] ease-[var(--ease-ss-out)] group-hover/ph:scale-105" />
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
        <p className="text-ss-caption text-[var(--ss-fg-muted)]">Fotos: Smart Summit 2025.</p>
      </Container>
    </Surface>
  );
}

/* ============================== 10. Gradients ============================== */
export function Gradients() {
  return (
    <Surface id="gradients" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="gradients-h"
          eyebrow="Superfícies"
          title="Dois degradês, **regras rígidas**."
          description="Linear: só roxo e verde, pode ser fundo. Forma livre: roxo, verde e azul, só no box Alvo v.2 ou em títulos sobre fundo branco."
        />
        <div className="ss-gradient-linear relative flex min-h-64 flex-col justify-between gap-8 p-6 text-ss-white sm:p-10">
          <Badge tone="white" className="self-start">
            Linear · Purple → Green
          </Badge>
          <p className="w-1/2 text-ss-h2 font-semibold sm:text-ss-h1">Fundo permitido</p>
          <p className="w-1/2 text-ss-small">Texto fica na metade roxa, onde o contraste com branco é seguro.</p>
        </div>
        <div className="grid gap-px bg-[var(--ss-line)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <figure className="flex flex-col gap-4 bg-ss-white p-6 sm:p-10">
            <Alvo version="v2" size={160} />
            <figcaption className="text-ss-small">
              <b>Forma livre · uso 1</b>
              <br />
              Box Alvo v.2 animado: anel com ondas de radar sobre o degradê oficial que desliza.
            </figcaption>
          </figure>
          <figure className="flex flex-col justify-between gap-6 bg-ss-white p-6 sm:p-10">
            <p className="text-ss-display font-semibold">
              <FreeformTitle>Virada de lote</FreeformTitle>
            </p>
            <figcaption className="text-ss-small">
              <b>Forma livre · uso 2</b>
              <br />
              Título sobre fundo branco, com a textura oficial recortada no texto.
            </figcaption>
          </figure>
        </div>
        <ul className="grid gap-px bg-[var(--ss-line)] text-ss-small sm:grid-cols-3">
          {[
            ["Não", "Degradê linear com outras cores ou direções que mudem as cores."],
            ["Não", "Forma livre como fundo de seção, card ou botão."],
            ["Não", "Degradê aplicado sobre o logotipo."],
          ].map(([k, v], i) => (
            <li key={i} className="bg-ss-white p-5">
              <b>{k}:</b> {v}
            </li>
          ))}
        </ul>
      </Container>
    </Surface>
  );
}

/* ============================== 11. Background Effects ============================== */
export function BackgroundEffects() {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useIsReduced();
  const [playing, setPlaying] = useState(false);
  const [driftPaused, setDriftPaused] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      else {
        v.pause();
        setPlaying(false);
      }
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <Surface id="background-effects" tone="dark">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="background-effects-h"
          eyebrow="Superfícies"
          title="Fundos com **movimento**, sob controle."
          description="Vídeo, pattern em esteira, conexão com luz, mosaico, radar, spotlight e parallax. Tudo pausa fora da tela, tem botão de pausa e respeita movimento reduzido."
        />
        <div className="relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-6 sm:p-10">
          <video
            ref={video}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            src={asset(media.aftermovie)}
            poster={asset(media.aftermoviePoster)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-ss-navy/70" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-ss-small text-ss-green">Vídeo de fundo · aftermovie 2025</p>
              <p className="text-ss-h1">Camada navy de 70% mantém o texto legível.</p>
            </div>
            <Button variant="inverse" size="sm" onClick={toggle} aria-pressed={!playing}>
              {playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            </Button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="relative isolate flex min-h-72 flex-col justify-between overflow-hidden border border-[var(--ss-line)] p-6">
            <PatternVivo rows={4} rowHeight={80} speed={driftPaused ? 0.0001 : 26} className="absolute -inset-x-10 -inset-y-4 -z-10 bg-transparent opacity-30" />
            <p className="text-ss-h3 font-semibold">Pattern em esteira</p>
            <Button variant="ghost" size="sm" className="self-start" onClick={() => setDriftPaused((v) => !v)} aria-pressed={driftPaused}>
              {driftPaused ? "Retomar" : "Pausar"} animação
            </Button>
          </div>
          <Spotlight className="min-h-72 border border-[var(--ss-line)]">
            <div className="flex h-full min-h-72 flex-col justify-between p-6">
              <p className="text-ss-h3 font-semibold">Spotlight</p>
              <p className="text-ss-small text-[var(--ss-fg-muted)]">Passe o ponteiro. Luz branca a 14%, inerte no toque.</p>
            </div>
          </Spotlight>
          <div className="relative min-h-72 overflow-hidden">
            <Parallax speed={0.25} className="absolute -inset-y-20 inset-x-0">
              <Image src={asset(media.apresentadora)} alt="Apresentadora no palco do Smart Summit 2025" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-top" />
            </Parallax>
            <p className="absolute bottom-0 left-0 bg-ss-navy px-4 py-2 text-ss-caption">Foto em parallax · 2025</p>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="relative isolate min-h-48 overflow-hidden">
            <ConexaoViva className="absolute inset-0 [aspect-ratio:auto]" />
            <p className="absolute bottom-0 left-0 bg-ss-navy px-4 py-2 text-ss-caption">Conexão · luz nas linhas</p>
          </div>
          <div className="relative isolate min-h-48 overflow-hidden">
            <Mosaico cols={4} rows={3} className="h-full w-full [aspect-ratio:auto]" />
            <p className="absolute bottom-0 left-0 bg-ss-navy px-4 py-2 text-ss-caption">Mosaico em onda</p>
          </div>
          <div className="relative isolate grid min-h-48 place-items-center overflow-hidden bg-ss-purple">
            <Alvo size={140} />
            <p className="absolute bottom-0 left-0 bg-ss-navy px-4 py-2 text-ss-caption">Alvo · radar</p>
          </div>
        </div>
        <div className="ss-gradient-linear h-2" aria-hidden />
      </Container>
    </Surface>
  );
}
