"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { asset, elements, icons } from "@/lib/ds/assets";
import { motionTokens as m } from "@/lib/ds/tokens";
import { cn } from "@/lib/ds/cn";
import {
  BackgroundDrift,
  Badge,
  BrandLogo,
  Button,
  ButtonLink,
  Container,
  FadeIn,
  HoverLift,
  Icon,
  Navigation,
  Parallax,
  Reveal,
  ScrollReveal,
  ScrollRevealItem,
  SectionHeading,
  Spotlight,
  Surface,
  TextReveal,
} from "@/components/ds";
import { siteNav } from "./nav";
import { Stage3D } from "./Stage3D";

/* ============================== 12. Motion Gallery ============================== */
function Demo({ name, api, children, replay = true }: { name: string; api: string; children: (k: number) => ReactNode; replay?: boolean }) {
  const [k, setK] = useState(0);
  return (
    <div className="flex flex-col border border-[var(--ss-line)] bg-ss-white">
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-ss-mist p-6">{children(k)}</div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div>
          <p className="text-ss-small font-semibold">{name}</p>
          <p className="text-ss-caption text-[var(--ss-fg-muted)]">{api}</p>
        </div>
        {replay ? (
          <Button size="sm" variant="ghost" onClick={() => setK((v) => v + 1)} aria-label={`Repetir ${name}`}>
            Repetir
          </Button>
        ) : null}
      </div>
    </div>
  );
}

const Tile = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <div className={cn("flex size-20 items-center justify-center bg-ss-navy text-ss-white", className)}>{children}</div>
);

function PageSwap() {
  const [page, setPage] = useState(0);
  const pages = [
    { t: "Sobre o evento", c: "ss-surface-dark" },
    { t: "Programação", c: "ss-surface-purple" },
  ];
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative h-24 w-full max-w-56 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            className={cn("absolute inset-0 flex items-end p-3 text-ss-small font-semibold", pages[page].c)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: m.duration.base, ease: m.ease.out }}
          >
            {pages[page].t}
          </motion.div>
        </AnimatePresence>
      </div>
      <Button size="sm" variant="solid" onClick={() => setPage((p) => 1 - p)}>
        Trocar página
      </Button>
    </div>
  );
}

function Curve({ pts, label, v }: { pts: readonly number[]; label: string; v: string }) {
  const [x1, y1, x2, y2] = pts;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="size-16 shrink-0 overflow-visible border border-[var(--ss-line)]" aria-hidden>
        <path d={`M0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0`} fill="none" stroke="var(--color-ss-purple)" strokeWidth="4" />
      </svg>
      <div className="text-ss-small">
        <b>{label}</b>
        <p className="text-ss-caption text-[var(--ss-fg-muted)]">{v}</p>
      </div>
    </div>
  );
}

export function MotionGallery() {
  const reduceRaw = useIsReduced();
  // preferência só existe no cliente: evita divergência de hidratação
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && reduceRaw;
  return (
    <Surface id="motion-gallery" tone="mist">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="motion-gallery-h"
          eyebrow="Experiência"
          title="Movimento **cinematográfico**, nunca ruidoso."
          description="Motion for React com tokens únicos de duração e curva. Tudo anima uma vez; nada fica em loop atrás do texto sem botão de pausa."
          aside={
            <Badge tone={reduce ? "purple" : "navy"} dot>
              Seu sistema: {reduce ? "movimento reduzido" : "movimento completo"}
            </Badge>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Demo name="Fade In" api="<FadeIn>">
            {(k) => (
              <FadeIn key={k}>
                <Tile />
              </FadeIn>
            )}
          </Demo>
          <Demo name="Reveal" api="<Reveal distance={24}>">
            {(k) => (
              <Reveal key={k}>
                <Tile className="bg-ss-purple" />
              </Reveal>
            )}
          </Demo>
          <Demo name="Text Reveal" api="<TextReveal text>">
            {(k) => <TextReveal key={k} inView={false} as="p" text="Conexões que **movem**" className="text-ss-h2 [--ss-highlight:var(--color-ss-purple)]" />}
          </Demo>
          <Demo name="Scroll Reveal" api="<ScrollReveal> + itens">
            {(k) => (
              <ScrollReveal key={k} className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <ScrollRevealItem key={i}>
                    <Tile className={cn("size-14", i === 1 && "bg-ss-purple", i === 2 && "bg-ss-green")} />
                  </ScrollRevealItem>
                ))}
              </ScrollReveal>
            )}
          </Demo>
          <Demo name="Hover" api="<HoverLift>" replay={false}>
            {() => (
              <HoverLift className="cursor-default">
                <div className="flex h-24 w-44 items-center justify-center bg-ss-white text-ss-small shadow-ss-raise">Passe o ponteiro</div>
              </HoverLift>
            )}
          </Demo>
          <Demo name="Spotlight" api="<Spotlight>" replay={false}>
            {() => (
              <Spotlight className="h-full w-full">
                <div className="ss-surface-dark flex h-full w-full items-center justify-center text-ss-small">Passe o ponteiro</div>
              </Spotlight>
            )}
          </Demo>
          <Demo name="Parallax" api="<Parallax speed={0.2}>" replay={false}>
            {() => (
              <div className="relative h-full w-full">
                <Parallax speed={0.35} className="absolute left-[15%] top-[10%]">
                  <Image src={asset(elements.setaRoxo)} alt="" width={80} height={80} className="size-20" />
                </Parallax>
                <Parallax speed={-0.2} className="absolute bottom-[8%] right-[15%]">
                  <Image src={asset(elements.alvoV2)} alt="" width={64} height={64} className="size-16" />
                </Parallax>
                <p className="absolute inset-x-0 bottom-0 text-center text-ss-caption text-[var(--ss-fg-muted)]">Role a página</p>
              </div>
            )}
          </Demo>
          <Demo name="Page Transition" api="template.tsx + AnimatePresence" replay={false}>
            {() => <PageSwap />}
          </Demo>
          <Demo name="Background Motion" api="<BackgroundDrift>" replay={false}>
            {() => (
              <BackgroundDrift className="absolute inset-0" duration={14} distance={50}>
                <Image src={asset(elements.patternLivreV1)} alt="" width={812} height={271} className="w-[140%] max-w-none opacity-80" />
              </BackgroundDrift>
            )}
          </Demo>
        </div>
        <div className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-2">
          <div className="flex flex-col gap-5 bg-ss-white p-6 sm:p-8">
            <h3 className="text-ss-h2">Curvas</h3>
            <Curve pts={m.ease.out} label="ease-ss-out" v="cubic-bezier(0.22, 1, 0.36, 1) · entradas e respostas" />
            <Curve pts={m.ease.inOut} label="ease-ss-in-out" v="cubic-bezier(0.65, 0, 0.35, 1) · trocas de estado" />
          </div>
          <div className="flex flex-col gap-3 bg-ss-white p-6 sm:p-8">
            <h3 className="text-ss-h2">Durações</h3>
            {Object.entries(m.duration).map(([k, v]) => (
              <div key={k} className="flex items-center gap-4 text-ss-small">
                <span className="w-24 font-semibold">{k}</span>
                <span className="h-2 bg-ss-purple" style={{ width: `${(v / 1.1) * 60}%` }} aria-hidden />
                <span className="tabular-nums text-[var(--ss-fg-muted)]">{Math.round(v * 1000)}ms</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 13. 3D Experience ============================== */
export function Experience3D() {
  return (
    <Surface id="experience-3d" tone="dark" className="overflow-hidden">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="experience-3d-h"
          eyebrow="Experiência"
          title="Profundidade com o **elemento oficial**."
          description="O elemento especial de 10 anos já é um render tridimensional. Ele vira o protagonista de um palco em camadas com perspectiva real, inclinação ao ponteiro e parallax."
        />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="relative">
            <div aria-hidden className="absolute inset-[12%] -z-0 bg-ss-purple/40 blur-3xl" />
            <Stage3D scrollParallax={false} className="relative max-w-[36rem]" />
          </div>
          <ul className="flex flex-col gap-px bg-[var(--ss-line)]">
            {[
              ["Camadas", "Boxes oficiais atrás (-50 a -10px) e o render 3D à frente (+60px), em preserve-3d."],
              ["Interação", "Inclinação de até 9° seguindo o ponteiro, com mola suave. No toque, fica estático."],
              ["Movimento lento", "Flutuação de 9 segundos e parallax de scroll no hero."],
              ["Fallback", "Com movimento reduzido, a composição vira imagem estática. Sem WebGL, sem custo de GPU."],
              ["Por que sem React Three Fiber", "Sem modelo 3D oficial (GLB), o WebGL só recriaria a forma, o que o guia não permite. O ganho visual não justifica cerca de 200 KB a mais."],
            ].map(([k, v]) => (
              <li key={k} className="bg-ss-navy py-4">
                <p className="text-ss-small font-semibold text-ss-green">{k}</p>
                <p className="text-ss-small text-[var(--ss-fg-muted)]">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 14. Responsive Preview ============================== */
const devices = [
  { id: "mobile", label: "Mobile", w: 375 },
  { id: "tablet", label: "Tablet", w: 768 },
  { id: "desktop", label: "Desktop", w: 1280 },
] as const;

export function ResponsivePreview() {
  const [dev, setDev] = useState<(typeof devices)[number]>(devices[0]);
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = wrap.current;
    const pv = inner.current;
    if (!el || !pv) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setScale(Math.min(1, avail / dev.w));
      setH(pv.offsetHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(pv);
    return () => ro.disconnect();
  }, [dev]);

  return (
    <Surface id="responsive-preview" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="responsive-preview-h"
          eyebrow="Experiência"
          title="Os mesmos componentes em **três larguras**."
          description="A moldura muda a largura real do conteúdo; os componentes respondem por container queries, como fariam na página."
        />
        <div role="group" aria-label="Largura da prévia" className="flex flex-wrap gap-2">
          {devices.map((d) => (
            <Button key={d.id} size="sm" variant={dev.id === d.id ? "solid" : "ghost"} aria-pressed={dev.id === d.id} onClick={() => setDev(d)}>
              {d.label} · {d.w}px
            </Button>
          ))}
        </div>
        <div ref={wrap} className="w-full overflow-hidden bg-ss-haze p-3 sm:p-6">
          {/* altura reservada = altura real × escala: sem sobra e sem layout shift */}
          <div style={{ height: h ? h * scale : undefined }}>
            <motion.div
              ref={inner}
              className="mx-auto overflow-hidden border border-[var(--ss-line)] bg-ss-white shadow-ss-raise"
              initial={false}
              animate={{ width: dev.w }}
              transition={{ duration: m.duration.slow, ease: m.ease.inOut }}
              style={{ scale, transformOrigin: "top left", marginLeft: scale < 1 ? 0 : undefined }}
            >
              <PreviewPage />
            </motion.div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}

function PreviewPage() {
  return (
    <div data-pv className="@container ss-root">
      <Navigation label="Prévia responsiva" items={siteNav} active="Sobre o evento" tone="dark" cta={{ label: "Inscreva-se", href: "#responsive-preview" }} />
      <div className="ss-surface-dark grid gap-6 px-5 pb-10 pt-8 @3xl:grid-cols-2 @3xl:px-10 @3xl:pb-14">
        <div className="flex flex-col gap-5">
          <p className="text-ss-small text-ss-green">4 e 5 de março de 2027 · ExpoRio</p>
          <p className="text-[clamp(2rem,8cqi,4rem)]">
            Dez anos de <b className="text-ss-green">conexões</b>
          </p>
          <ButtonLink href="#responsive-preview" variant="primary" arrow className="self-start">
            Garanta seu ingresso
          </ButtonLink>
        </div>
        <div className="mx-auto w-full max-w-72 @3xl:max-w-none">
          <Image src={asset(elements.elemento3d)} alt="" width={919} height={864} className="h-auto w-full" />
        </div>
      </div>
      <div className="grid gap-px bg-ss-haze @xl:grid-cols-3">
        {[
          { i: "agenda" as const, t: "Programação" },
          { i: "pessoa" as const, t: "Palestrantes" },
          { i: "parceria" as const, t: "Patrocinadores" },
        ].map((c) => (
          <div key={c.t} className="flex items-center gap-4 bg-ss-white p-5">
            <Icon name={c.i} tone="purple" className="size-10" />
            <span className="text-ss-body font-semibold text-ss-navy">{c.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================== Footer ============================== */
export function Footer() {
  return (
    <footer className="ss-surface-dark border-t border-[var(--ss-line)]">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <BrandLogo variant="vertical" surface="dark" width={240} />
        <div className="flex flex-col gap-2 text-ss-caption text-[var(--ss-fg-muted)] md:items-end md:text-right">
          <p>
            <b className="text-ss-white">Design System v2.0</b> · Smart Summit 2027
          </p>
          <p>Elementos e logotipos: arquivos oficiais do Guia Pocket de uso da marca. Uso restrito.</p>
        </div>
      </Container>
    </footer>
  );
}
