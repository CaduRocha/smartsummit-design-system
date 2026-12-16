# Smart Summit 2027 · Design System v2.0

Rota: `/design-system` · Next.js 16 (App Router) · Tailwind CSS 4 · Motion for React 12 · TypeScript

## 1. Como integrar ao repositório oficial

Copie as pastas sem substituir nada existente:

| Origem | Destino | Observação |
|---|---|---|
| `app/design-system/` | `app/design-system/` | Rota isolada com layout, template e seções próprios |
| `components/ds/` | `components/ds/` | Biblioteca de componentes (prefixo `ds` evita colisão) |
| `lib/ds/` | `lib/ds/` | Tokens JS, assets, fonte, contraste |
| `styles/ds-tokens.css` | `styles/ds-tokens.css` | Tokens visuais (fonte da verdade) |
| `app/fonts/lexend-exa-*.woff2` | `app/fonts/` | Lexend Exa Light e SemiBold, OFL 1.1 |
| `public/brand/`, `public/media/` | `public/` | Arquivos oficiais e mídias de 2025 |
| `scripts/check-tokens.mjs` | `scripts/` | Paridade de tokens e proibição de hex solto |

Depois:

1. Se o projeto já usa Tailwind 4, adicione ao CSS global existente apenas `@import "../styles/ds-tokens.css";` (depois de `@import "tailwindcss";`). Todos os utilitários usam o prefixo `ss-`, então não colidem com classes existentes.
2. Se o projeto usa Tailwind 3, não migre por causa disto: avise antes, porque `@theme`/`@utility` são do Tailwind 4.
3. `npm i motion` (única dependência nova de runtime).
4. Ajuste o alias `@/*` se o projeto usar outro.
5. **Não copie** `app/layout.tsx`, `app/page.tsx`, `app/globals.css` nem `next.config.ts`: existem só para o projeto standalone rodar.

Nada aqui toca Home, Supabase, autenticação, Sympla ou regras de negócio.

## 2. Tokens

Fonte da verdade: `styles/ds-tokens.css` (`@theme static`). `lib/ds/tokens.ts` espelha apenas o que o JS precisa. `npm run check:tokens` falha se os dois divergirem ou se algum componente tiver hex solto.

### Cores (Guia Pocket, p. 7)

| Token | Hex | Uso |
|---|---|---|
| `ss-navy` | #000049 | Texto em fundo claro, superfície escura principal |
| `ss-purple` | #4E008E | Blocos de apoio; destaque em texto sobre branco |
| `ss-green` | #40C1AC | **Só destaques**: palavras, botões, contornos, indicadores |
| `ss-white` | #FFFFFF | Superfície clara, texto sobre escuro |
| `ss-mist`, `ss-haze` | navy 4% e 9% + branco | Tons de interface derivados (não são cores novas) |
| `ss-error` | #C0123C | Cor funcional, só para erro de formulário |

Equivalentes de impressão (`ss-print-*`) ficam documentados, mas não devem ser usados em tela.

**Decisão de acessibilidade:** verde sobre branco tem contraste de 2,22:1. Texto verde só em fundos escuros; em fundo claro o destaque em texto é roxo SemiBold. Botão verde leva texto navy (8,6:1).

### Superfícies

`ss-surface-light | mist | dark | purple` definem fundo, texto (`--ss-fg`, `--ss-fg-muted`), linhas (`--ss-line`), anel de foco (`--ss-focus`) e cor de destaque (`--ss-highlight`). Componentes leem essas variáveis e funcionam em qualquer superfície.

### Tipografia

- Família única: Lexend Exa, pesos 300 e 600, auto-hospedada via `next/font/local` (sem requisição externa, `display: swap`, fallback métrico Arial).
- Espaçamento -80 → `letter-spacing: -0.08em` (unidade de tracking = 1/1000 em).
- Entrelinha = tamanho + 10. O guia é diagramado no Canva, onde 1 pt = 1 px de tela, então `line-height: calc(1em + 10px)`, recalculado em cada elemento (`.ss-root *`). Exemplo do guia: 40 → 50 confere.
- Escala fluida: `text-ss-display-xl`, `display`, `h1`, `h2`, `h3`, `lead`, `body`, `small`, `caption`.
- Proibido `uppercase` em títulos e textos.

### Espaçamento, radius, bordas, sombras, breakpoints

- Base Tailwind 4px + `px-ss-gutter`, `py-ss-section`, `gap-ss-stack` (fluidos), `max-w-ss` (80rem), `max-w-ss-prose`.
- Radius: `ss-none` 0, `ss-xs` 2px, `ss-sm` 4px. Identidade em blocos, cantos retos.
- Bordas: `--color-ss-line-light`, `--color-ss-line-dark`.
- Sombras: `shadow-ss-raise`, `shadow-ss-overlay`, `--ss-depth-filter` (elementos 3D). **Nunca no logotipo.**
- Breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536 (mobile first). Componentes compostos usam container queries.

### Gradientes autorizados

1. `ss-gradient-linear`: roxo → verde, pode ser fundo. Texto branco só na metade roxa.
2. Forma livre: arquivo oficial `public/brand/gradients/forma-livre.webp`, **somente** no box Alvo v.2 (já embutido no asset) ou em títulos sobre fundo branco (`background-clip: text`).

## 3. Componentes (`components/ds`)

| Componente | Destaques |
|---|---|
| `BrandLogo` | Seleciona arquivo oficial por `variant` + `surface`; só controla largura; largura mínima; sem efeitos |
| `Button`, `ButtonLink` | primary, solid, inverse, outline, ghost · sm/md/lg · `arrow`, `loading`, disabled |
| `Badge` | green, purple, navy, white, outline · caixa normal |
| `Card` | light/mist/dark/purple · `interactive` = elevação + spotlight + linha verde |
| `MetricCard` | Contagem até o valor real; `pending` mostra “A confirmar” (nunca inventa) |
| `SpeakerCard`, `SpeakerCarousel` | Foto quadrada com fundo original + plaquinha navy (nome em verde, cargo em branco); carrossel com `Seta` trem 2.5rem nas laterais, no meio da foto |
| `Navigation` | Logo por fundo, indicador verde, CTA, gaveta mobile (Esc), container queries |
| `SectionHeading` | Sobretítulo + Text Reveal com `**destaques**` |
| `Container`, `Surface` | Largura/gutter e contexto de superfície |
| `Modal` | Foco preso, Esc, foco devolvido, scroll travado sem layout shift |
| `Input` | Rótulo, dica, erro, sucesso, contador, textarea, 16px |
| `Tabs` | WAI-ARIA, setas/Home/End, indicador animado |
| `Accordion` | aria-expanded, altura animada, único ou múltiplo |

## 4. Motion System (`components/ds/motion`)

Tokens: `ease-ss-out` cubic-bezier(0.22,1,0.36,1), `ease-ss-in-out` cubic-bezier(0.65,0,0.35,1); durações fast 160ms, base 280ms, slow 600ms, cinematic 1100ms; distâncias 12/24/48px; stagger 40/80ms.

| Primitivo | Uso |
|---|---|
| `FadeIn` | Opacidade ao montar |
| `Reveal` | Opacidade + subida ao montar |
| `TextReveal` | Palavras saem de máscara; texto completo em `sr-only` |
| `ScrollReveal` + `ScrollRevealItem` | Uma vez ao entrar na viewport, em cascata |
| `HoverLift` | Elevação com mola suave |
| `Spotlight` | Luz branca 14% seguindo o ponteiro; inerte no toque |
| `Parallax` | Deslocamento por scroll; `speed` 0.1–0.3 recomendado |
| `PageTransition` | Via `app/design-system/template.tsx` |
| `BackgroundDrift` | Deriva lenta; pausa fora da tela; aceita `paused` |
| `useTilt` + `TiltLayer` | Inclinação 3D com profundidade por camada |

Regras: `MotionConfig reducedMotion="user"` na rota remove transformações quando o sistema pede movimento reduzido; loops só com botão de pausa e pausados fora da viewport; vídeo de fundo não carrega antes de entrar na tela (`preload="none"`) e não toca com movimento reduzido.

## 5. Experiência 3D

Hero e seção 13 usam o render oficial do “Elemento especial 10 anos” em palco CSS 3D (preserve-3d, translateZ, tilt ao ponteiro, flutuação de 9s, parallax). React Three Fiber **não** foi adicionado: sem um modelo 3D oficial (GLB), o WebGL só recriaria a forma, o que o guia não permite, e custaria cerca de 200 KB a mais. Fallback: composição estática com movimento reduzido.

## 6. Testes executados

- `tsc --noEmit` e `next build`: ok, rota estática.
- `npm run check:tokens`: tokens em sincronia, nenhum hex solto em componentes.
- Screenshots das 14 seções em 1440px e 390px, mais 375/768: sem overflow horizontal.
- axe-core (WCAG 2.1 AA + boas práticas), movimento normal e reduzido: 0 violações, exceto as 2 amostras de contraste reprovado exibidas de propósito na tabela de contraste.
- Interação (Playwright): modal (foco preso, Esc, foco devolvido), tabs por teclado, accordion, validação do formulário, gaveta mobile com Esc, prévia responsiva sem overflow.
- CLS acima da dobra: 0. Sem erros de console nem de hidratação nos dois modos de movimento.

## 7. Pendências de assets oficiais

1. **Logos em PNG/SVG com transparência.** Os arquivos `*_4x.png` do projeto são JPEG com fundo branco (o branco fica invisível). Foram usados os logos com transparência embutidos no próprio Guia Pocket. Substituir por SVG oficial quando disponível.
2. **Logo reduzido para fundo claro.** Não veio no material; o componente bloqueia essa combinação.
3. **Elementos em vetor ou alta resolução.** Pattern, Alvo, Conexão e Seta vieram do guia a 271px (boxes) e 812px (larguras livres): suficiente em 1x, levemente macio em telas 2x grandes.
4. **Elemento 3D em mais ângulos ou fonte 3D (GLB/render em camadas)** para habilitar profundidade real e eventual WebGL.
5. **Ícones** em SVG (vieram rasterizados do guia).
6. **Dados reais** (palestrantes, métricas de venda, link Sympla) virão do backoffice; o showcase usa placeholders sinalizados e o estado “A confirmar”.

## v0.7 — Motion engine, ícones sólidos, Heroes, SpeakerCard

**Bibliotecas de movimento**
- **GSAP 3.15 + ScrollTrigger** (`@gsap/react` `useGSAP`): reveals, TextReveal letra a letra, Parallax com scrub, saída do Hero guiada pela rolagem. Config central em `components/ds/motion/gsap.ts` (eases `expo.out`/`power3.inOut`, durações e staggers).
- **Lenis 1.3**: rolagem suave sincronizada ao ticker do GSAP (`SmoothScroll`), com âncoras compensando o header (offset 72px).
- **Motion for React 12** segue para layout, AnimatePresence, hover e tilt.
- `MotionBoot` (componente de servidor) adiciona `ss-motion` ao `<html>` antes da 1ª pintura; estados iniciais ficam no CSS (`[data-reveal]`, `[data-sr-item]`, `[data-fade]`, `.ss-tr-char`), então nada pisca e, sem JS ou com reduced motion, tudo aparece normal.
- Reduced motion: Lenis desligado, GSAP não anima, conteúdo visível.

**Primitivas**: `FadeIn`, `Reveal`, `ScrollReveal`/`ScrollRevealItem`, `ScrollFade` (eyebrow/descrição de seção), `TextReveal`, `Parallax` — agora GSAP; props são de `div`.

**Ícones**: `<Icon name tone>` usa máscara CSS (`public/brand/icons/mask/*.webp`) e cor sólida da paleta: `highlight` (padrão), `navy`, `purple`, `green`, `white`, `current`.

**SpeakerCard**: o card de vidro do Motion Lab (T6) virou componente do DS (`components/ds/SpeakerCard.tsx`). O antigo card simples chama-se `SpeakerCardBlock`.

**Heroes**: nova seção em Componentes com as abas H5, H1, H2, H6 e H4 do Motion Lab.

## 2.0 · Fase 1 — Arquitetura de motion (para validação)

Plano em três checkpoints: **1. arquitetura e tokens** (esta entrega) → 2. componentes → 3. cenas pesadas (3D concentrado no Hero, Speaker Stage e transições especiais; R3F com lazy load).

| Peça | Arquivo | Papel |
|---|---|---|
| MotionProvider | `components/ds/motion/MotionProvider.tsx` | Nível `full` / `lite` / `reduced`, pausa global, Lenis opcional (desligado por padrão), refresh do ScrollTrigger quando a página muda de altura |
| MotionTokens | `components/ds/motion/tokens.ts` | instant 120 · fast 220 · normal 450 · dramatic 800 · cinematic 1200 ms · ambient 8–20 s; curvas outExpo, out (power2.out), inOut (power3.inOut), linear; distâncias e cascatas. Espelho em `ds-tokens.css` |
| MotionPresets | `components/ds/motion/presets.ts` | reveal-up, reveal-mask, split-text (GSAP SplitText), stagger-grid, parallax-layer, ambient-float, horizontal-story, cinematic-transition |
| MotionHooks | `components/ds/motion/hooks.ts` | `usePreset(preset, params, { on: "mount" \| "scroll" \| "manual" })` com `replay()`; `useMagnetic`; `useSpotlight` |
| MotionAccessibility | `MotionBoot.tsx` + CSS | Estado inicial antes da 1ª pintura, simulação de reduzido, pausa de CSS e vídeo |
| MotionControls | `components/ds/motion/MotionControls.tsx` | Painel flutuante: nível, pausar tudo, rolagem suave |

Regras: GSAP para timeline e rolagem; Motion for React para interação; CSS para microinterações. Um elemento nunca é animado por duas bibliotecas. Presets animam só transform, opacity, clip-path (e filter em full).

Níveis: **lite** (toque ou < 1024px) corta distâncias pela metade, remove blur, troca letras por palavras no split-text e transforma horizontal-story em trilho nativo. **reduced** mostra tudo imediatamente.

Primitivas antigas (`FadeIn`, `Reveal`, `ScrollReveal`, `ScrollFade`, `Parallax`) mantêm a API e agora usam os presets.

## 2.0 · Fase 2 — Brand Elements vivos

Biblioteca `components/ds/brand/` (CSS puro, só transform/opacidade, pausa fora da tela via `<Live>`, desliga com movimento reduzido, camada extra some no Lite):

| Componente | Movimento |
|---|---|
| `Seta` | `trem` (onda de 3), `salto` (sai e reentra) — só para a frente; geometria medida no arquivo oficial |
| `Alvo` v1/v2 | 3 ondas de radar, anel que respira, ponto em órbita; v2 sobre degradê linear que desliza |
| `PatternVivo` | esteira infinita com recortes sem perdas do Pattern oficial (`derived/pattern-row-*`); faixas em sentidos opostos ou juntas |
| `ConexaoViva` | geometria do arquivo oficial redesenhada em SVG (nítida em qualquer tamanho) + pulsos de luz só nas linhas |
| `Mosaico` | blocos oficiais virando em onda (determinístico) |
| `Selo`, `Elemento10` | texto em órbita; 3D oficial flutuando sobre radar |

Componentes refeitos: Button (Seta oficial, ondas ao toque, magnético, carregando→sucesso), Card (`live`, `accent` seta/alvo/pattern/conexão), SpeakerCard sem foto (pattern em esteira), Input (linha de foco, tremor no erro, check desenhado), Territories (radar e seta), Hero e CenaCinematica (camadas com parallax por rolagem). Nova seção 02 “Brand Elements” com controles de velocidade, pausa, versão e direção.
