"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {  } from "motion/react";
import { useIsReduced } from "@/components/ds/motion/MotionProvider";
import { asset, icons } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import {
  PatternVivo,
  Seta,
  Accordion,
  Badge,
  Button,
  Card,
  Container,
  Input,
  MetricCard,
  Modal,
  Navigation,
  ScrollReveal,
  ScrollRevealItem,
  SectionHeading,
  Icon,
  Surface,
  Tabs,
} from "@/components/ds";
import { siteNav } from "./nav";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-ss-caption text-[var(--ss-fg-muted)]">{children}</p>;
}

/** Nome do componente (código) para quem monta a página. */
function Code({ children, className }: { children: string; className?: string }) {
  return <code className={cn("text-ss-caption font-semibold text-[var(--ss-highlight,var(--color-ss-purple))]", className)}>{children}</code>;
}

/* ============================== 4. Buttons ============================== */
export function Buttons() {
  const [phase, setPhase] = useState<"idle" | "loading" | "success">("idle");
  const [live, setLive] = useState(true);
  const reduce = useIsReduced();
  const loading = phase === "loading";
  const run = () => {
    setPhase("loading");
    window.setTimeout(() => setPhase("success"), 1500);
    window.setTimeout(() => setPhase("idle"), 3100);
  };
  // ciclo automático do carregamento enquanto a animação ao vivo estiver ligada
  useEffect(() => {
    if (!live || reduce) return;
    const id = window.setInterval(run, 5200);
    return () => window.clearInterval(id);
  }, [live, reduce]);

  return (
    <Surface id="buttons" tone="light" data-ss-live={live ? "on" : "off"}>
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="buttons-h"
          eyebrow="Componentes"
          title="Botões com **intenção** clara."
          description="Verde para a ação principal, navy ou branco para a secundária, contorno verde e ghost para o resto. Com a opção ao vivo, os botões se animam sozinhos: brilho que atravessa, seta que avança e contorno que pulsa."
          aside={
            <Button size="sm" variant={live ? "solid" : "outline"} onClick={() => setLive((v) => !v)} aria-pressed={!live}>
              {live ? "Pausar animação" : "Animar ao vivo"}
            </Button>
          }
        />
        <div className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-2">
          {(["light", "dark"] as const).map((tone, t) => (
            <div key={tone} className={cn("flex flex-col gap-8 p-6 sm:p-10", tone === "dark" ? "ss-surface-dark" : "ss-surface-light")}>
              <Label>
                {tone === "dark" ? "Sobre fundo escuro" : "Sobre fundo claro"} · <Code>{"<Button />"}</Code>
              </Label>
              <Code className="-mb-5">{`variant="primary" arrow · variant="${tone === "dark" ? "inverse" : "solid"}"`}</Code>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" arrow live liveDelay={t * 0.6}>
                  Garanta seu ingresso
                </Button>
                <Button variant={tone === "dark" ? "inverse" : "solid"} live liveDelay={0.9 + t * 0.6}>
                  Ver programação
                </Button>
              </div>
              <Code className="-mb-5">{'variant="outline" · variant="ghost" arrow'}</Code>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" live liveDelay={0.4 + t * 0.6}>
                  Seja palestrante
                </Button>
                <Button variant="ghost" arrow live liveDelay={1.3 + t * 0.6}>
                  Saiba mais
                </Button>
              </div>
              <Code className="-mb-5">{'size="sm" · size="md" · size="lg"'}</Code>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="sm" live liveDelay={0.2 + t * 0.6}>
                  Pequeno
                </Button>
                <Button variant="primary" size="md" live liveDelay={0.5 + t * 0.6}>
                  Médio
                </Button>
                <Button variant="primary" size="lg" live liveDelay={0.8 + t * 0.6}>
                  Grande
                </Button>
              </div>
              <Code className="-mb-5">{"loading / success · magnetic · disabled"}</Code>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" loading={loading} success={phase === "success"} onClick={run} live liveDelay={1.1 + t * 0.6}>
                  {loading ? "Processando" : phase === "success" ? "Ingresso reservado" : "Testar carregamento"}
                </Button>
                <Button variant="primary" size="lg" arrow magnetic>
                  Botão magnético
                </Button>
                <Button variant={tone === "dark" ? "inverse" : "solid"} disabled>
                  Desabilitado
                </Button>
              </div>
            </div>
          ))}
        </div>
        <ul className="grid gap-4 text-ss-small sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Ao vivo", "Brilho a cada 3,4s, Seta oficial saltando e contorno pulsando, sem hover. Pausável."],
            ["Hover", "Cor mais clara, Seta acelera e o botão magnético segue o ponteiro (desktop)."],
            ["Pressionado", "Escala 0.98 e onda a partir do ponto de toque. Estados carregando → sucesso com check desenhado."],
            ["Foco", "Anel de 3px com 3px de afastamento, só pelo teclado."],
            ["Área de toque", "Mínimo de 40px (sm) e 48px (md)."],
          ].map(([k, v]) => (
            <li key={k} className="border-t-2 border-ss-navy pt-3">
              <b>{k}</b>
              <p className="text-[var(--ss-fg-muted)]">{v}</p>
            </li>
          ))}
        </ul>
        <p className="text-ss-caption text-[var(--ss-fg-muted)]">
          Uso: <code className="bg-ss-mist px-1.5 py-0.5">{"<Button live arrow magnetic success={…}>"}</code>. Com movimento reduzido no sistema, a animação ao vivo fica desligada.
        </p>
      </Container>
    </Surface>
  );
}

/* ============================== 5. Cards ============================== */
const featureCards = [
  { tone: "light", icon: "agenda", title: "Programação", text: "Palcos, territórios e horários publicados pelo backoffice.", accent: "seta" },
  { tone: "dark", icon: "pessoa", title: "Palestrantes", text: "Cards com nome, cargo e categoria vindos do cadastro.", accent: "alvo" },
  { tone: "purple", icon: "parceria", title: "Patrocinadores", text: "Cotas e marcas parceiras de cada edição.", accent: "pattern" },
] as const;

export function Cards() {
  return (
    <Surface id="cards" tone="mist">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="cards-h"
          eyebrow="Componentes"
          title="Cards em **blocos**, como no guia."
          description="Cantos retos e superfícies chapadas. Cada card carrega um elemento oficial animado (Seta, Alvo, Pattern, Conexão) e uma linha de corrente na base; ao interagir, sobem e recebem spotlight."
        />
        <Label>
          <Code>{'<Card tone interactive live accent="seta | alvo | pattern" />'}</Code> · ícones com <Code>{"<Icon name />"}</Code>
        </Label>
        <ScrollReveal className="grid gap-4 md:grid-cols-3">
          {featureCards.map((c, i) => (
            <ScrollRevealItem key={c.title}>
              <Card tone={c.tone} interactive live accent={c.accent} href="#cards" className="[--ss-live-delay:0s]" >
                <span className="ss-bob relative z-[1] inline-block self-start" style={{ "--ss-live-delay": `${i * 0.5}s` } as React.CSSProperties}>
                  <Icon name={c.icon} className="size-14" />
                </span>
                <h3 className="mt-6 text-ss-h2">{c.title}</h3>
                <p className="text-ss-body text-[var(--ss-fg-muted)]">{c.text}</p>
                <span className="mt-auto pt-4 text-ss-small font-semibold text-[var(--ss-highlight)]">Card interativo</span>
              </Card>
            </ScrollRevealItem>
          ))}
          <ScrollRevealItem className="md:col-span-3">
            <Card tone="dark" live accent="conexao" className="min-h-48 justify-end">
              <Code className="relative z-[1] mb-auto">{'<Card tone="dark" live accent="conexao" />'}</Code>
              <h3 className="relative z-[1] text-ss-h2">Conexões que <b className="font-semibold text-ss-green">acendem</b></h3>
              <p className="relative z-[1] max-w-xl text-ss-body text-[var(--ss-fg-muted)]">
                O arquivo oficial Conexão como fundo de card: pulsos de luz percorrem as linhas sem nenhuma interação.
              </p>
            </Card>
          </ScrollRevealItem>
        </ScrollReveal>

        <div>
          <h3 className="text-ss-h2">MetricCard</h3>
          <p className="mb-4">
            <Code>{"<MetricCard value suffix label caption tone pending />"}</Code>
          </p>
          <div className="grid gap-px bg-[var(--ss-line)] sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard value={10} suffix="anos" label="História do evento" caption="Edição comemorativa" />
            <MetricCard value={2} suffix="dias" label="Duração" caption="4 e 5 de março de 2027" tone="purple" />
            <MetricCard value={2027} label="Edição" caption="ExpoRio Cidade Nova" tone="light" />
            <MetricCard label="Ingressos vendidos" caption="Virá da integração com a Sympla" pending tone="light" />
          </div>
          <p className="mt-3 text-ss-caption text-[var(--ss-fg-muted)]">
            Só números confirmados. Sem dado real, o card mostra o estado “A confirmar”.
          </p>
        </div>

      </Container>
    </Surface>
  );
}

/* ============================== 6. Forms ============================== */
type Errors = Partial<Record<"nome" | "exibicao" | "email" | "bio", string>>;

export function Forms() {
  const [errors, setErrors] = useState<Errors>({});
  const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") ?? "").trim();
    const exibicao = String(f.get("exibicao") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const bio = String(f.get("bio") ?? "").trim();
    const next: Errors = {};
    if (nome.split(/\s+/).filter(Boolean).length < 2) next.nome = "Informe nome e sobrenome.";
    if (!exibicao) next.exibicao = "Informe como o nome aparece no site.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Informe um e-mail válido.";
    if (bio.length < 50) next.bio = `A mini bio precisa de pelo menos 50 caracteres (faltam ${50 - bio.length}).`;
    setErrors(next);
    setOk(Object.keys(next).length === 0);
  };
  return (
    <Surface id="forms" tone="light">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="forms-h"
          eyebrow="Componentes"
          title="Formulários **calmos**, uma coluna."
          description="Rótulo sempre visível, dica e erro ligados ao campo, contador quando há limite. Exemplo com regras do pré-cadastro “Seja palestrante” do PRD."
        />
        <div className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <form noValidate onSubmit={submit} className="flex flex-col gap-6 bg-ss-white p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-ss-h2">Seja palestrante</h3>
              <Badge tone="outline">Demonstração, nada é enviado</Badge>
            </div>
            <Label>
              <Code>{"<Input label required maxLength counter hint error />"}</Code> · <Code>{"<Input multiline />"}</Code> ·{" "}
              <Code>{'<Button type="submit" />'}</Code> · <Code>{"<Badge />"}</Code>
            </Label>
            <Input name="nome" label="Nome completo" required maxLength={120} autoComplete="name" error={errors.nome} />
            <Input
              name="exibicao"
              label="Nome para exibição no site"
              required
              maxLength={40}
              counter
              hint="Aparece nos cards e na programação."
              error={errors.exibicao}
            />
            <Input name="email" type="email" label="E-mail" required maxLength={254} autoComplete="email" error={errors.email} />
            <Input
              name="bio"
              multiline
              label="Mini bio"
              required
              maxLength={500}
              counter
              hint="De 50 a 500 caracteres."
              error={errors.bio}
            />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" variant="solid" arrow>
                Validar formulário
              </Button>
              <p role="status" className="flex items-center gap-3 text-ss-small font-semibold">
                {ok ? (
                  <>
                    <Seta variant="trem" size="1.1rem" />
                    Tudo certo. Na versão real, o envio passa pela validação do servidor.
                  </>
                ) : (
                  ""
                )}
              </p>
            </div>
          </form>
          <div className="ss-surface-dark flex flex-col gap-6 overflow-hidden p-6 sm:p-10">
            <PatternVivo rows={1} rowHeight={44} speed={24} className="-mx-6 -mt-6 sm:-mx-10 sm:-mt-10" />
            <Label>
              Estados · <Code>{"<Input hint | error | success | disabled />"}</Code> · topo: <Code>{"<PatternVivo />"}</Code>
            </Label>
            <Input label="Padrão" placeholder="Digite aqui" />
            <Input label="Com dica" defaultValue="ExpoRio" hint="Texto de apoio abaixo do campo." />
            <Input label="Com erro" defaultValue="email@" error="Formato de e-mail inválido." />
            <Input label="Válido" defaultValue="contato@empresa.com.br" success="E-mail confirmado." />
            <Input label="Desabilitado" defaultValue="Indisponível" disabled />
          </div>
        </div>
      </Container>
    </Surface>
  );
}

/* ============================== 7. Navigation ============================== */
export function NavigationSection() {
  const [modal, setModal] = useState(false);
  return (
    <Surface id="navigation" tone="mist">
      <Container className="flex flex-col gap-ss-stack">
        <SectionHeading
          id="navigation-h"
          eyebrow="Componentes"
          title="Navegação, abas, **acordeão** e modal."
          description="Os cabeçalhos abaixo usam container queries: estreite a janela e o menu vira gaveta. Itens do menu seguem as páginas do PRD."
        />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-ss-small text-[var(--ss-fg-muted)]">
              <b className="text-ss-navy">Header claro</b> · <Code>{'<Navigation tone="light" />'}</Code>
            </p>
            <Navigation items={siteNav} label="Exemplo claro" active="Programação" tone="light" cta={{ label: "Inscreva-se", href: "#navigation" }} />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-ss-small text-[var(--ss-fg-muted)]">
              <b className="text-ss-navy">Header escuro</b> · <Code>{'<Navigation tone="dark" />'}</Code>
            </p>
            <Navigation items={siteNav} label="Exemplo escuro" active="Palestrantes" tone="dark" cta={{ label: "Inscreva-se", href: "#navigation" }} />
          </div>
        </div>
        <div className="grid gap-px bg-[var(--ss-line)] lg:grid-cols-2">
          <div className="bg-ss-white p-6 sm:p-10">
            <Label>
              <Code>{"<Tabs />"}</Code> · setas do teclado alternam as abas
            </Label>
            <Tabs
              label="Dias do evento"
              className="mt-4"
              tabs={[
                {
                  id: "d4",
                  label: "4 de março",
                  content: <EmptyState text="A programação do primeiro dia será publicada pelo backoffice." />,
                },
                {
                  id: "d5",
                  label: "5 de março",
                  content: <EmptyState text="A programação do segundo dia será publicada pelo backoffice." />,
                },
                {
                  id: "local",
                  label: "Local",
                  content: (
                    <p className="text-ss-body">
                      <b>ExpoRio Cidade Nova</b>, Rio de Janeiro.
                    </p>
                  ),
                },
              ]}
            />
          </div>
          <div className="bg-ss-white p-6 sm:p-10">
            <Label>
              <Code>{"<Accordion />"}</Code>
            </Label>
            <div className="mt-4">
              <Accordion
                defaultOpen={["a"]}
                items={[
                  { id: "a", title: "Quando usar o verde?", content: "Apenas em destaques: palavras, botões, contornos e elementos." },
                  { id: "b", title: "Posso escrever títulos em caixa alta?", content: "Não. O guia proíbe títulos e textos integralmente em caixa alta." },
                  { id: "c", title: "Qual versão do logo usar?", content: "A assinatura especial de 10 anos, na versão para fundo claro ou escuro conforme a superfície." },
                ]}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-4 bg-ss-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h3 className="text-ss-h2">Modal</h3>
            <p className="text-ss-caption"><Code>{"<Modal />"}</Code></p>
            <p className="text-ss-body text-[var(--ss-fg-muted)]">Foco preso no diálogo, Esc fecha, foco volta ao botão.</p>
          </div>
          <Button variant="solid" onClick={() => setModal(true)}>
            Abrir modal
          </Button>
        </div>
        <Modal
          open={modal}
          onClose={() => setModal(false)}
          title="Inscrições"
          description="As inscrições são feitas na Sympla, pelo link oficial cadastrado para a edição no backoffice."
          footer={
            <Button variant="primary" onClick={() => setModal(false)}>
              Entendi
            </Button>
          }
        />
      </Container>
    </Surface>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 border border-dashed border-[var(--ss-line)] p-6">
      <Icon name="agenda" className="size-10" />
      <p className="text-ss-body text-[var(--ss-fg-muted)]">{text}</p>
    </div>
  );
}
