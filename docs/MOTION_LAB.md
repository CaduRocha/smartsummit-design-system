# Motion Lab · Smart Summit 2027 (v0.4 · 26 experiências)

Rota isolada `/motion-lab`. Não é importada pelo site nem pelo `/design-system`: serve para testar e aprovar movimento antes da implementação definitiva. Reutiliza tokens (`styles/ds-tokens.css`, `lib/ds/tokens.ts`) e componentes (`components/ds`).

**Como escolher:** em cada experiência, “Escolher”. A seleção fica salva no navegador e “Copiar seleção” gera a lista (código + nome) para aprovação.

**Dados:** territórios (A–D) e palestrantes (A1…D4) são exemplos neutros; retratos são silhuetas. Vídeo e fotos de fundo são da edição 2025 e estão legendados. A contagem regressiva usa 4/3/2027 0h (Brasília) até a programação definir o horário de abertura.

## Catálogo

| Código | Experiência | Técnica | Custo | Melhor uso |
|---|---|---|---|---|
| H5 | Contador de 10 anos que vira logo | Fundo preto + aftermovie P&B com véu; contador 1→10 com aceleração e desaceleração; 10 vira assinatura de 10 anos + slogan; cantos em fade | Médio | Hero da Home |
| H6 | Linhas que desenham o caminho | Linhas do elemento Conexão se preenchem com a rolagem; ponto de luz percorre a linha principal e acende 5 paradas | Médio | Narrativa da jornada / Sobre |
| H1 | Tipografia cinemática | Máscaras por linha, traço verde, entrada do 3D com foco, parallax ao ponteiro | Leve | Hero da Home |
| H2 | Montagem em blocos | Blocos oficiais com mola até a grade do guia; título forma livre por clip-path | Leve | Hero claro, campanha |
| H3 | Reel com máscara no scroll | Vídeo recortado que abre com a rolagem (clip-path ligado ao scroll) | Médio | Abertura imersiva, página Sobre |
| H4 | Palco 3D guiado pelo scroll | Seção fixa, rotação do 3D e 3 mensagens por etapa | Médio | Storytelling dos 10 anos |
| P1 | Palestrante que sai do card | Recorte ultrapassa o topo do bloco; cresce da base no hover/foco | Leve | Grade de Top Speakers |
| P2 | Palco com o nome atrás | 4 camadas com parallax ao ponteiro; nome gigante atrás do recorte; setas trocam | Médio | Destaque da Home / página do palestrante |
| P3 | Revelação com luz de palco | Silhueta → cor por máscara animada + faixa de luz | Leve | Anúncio de palestrante confirmado |
| P4 | Palestrantes que sobem do bloco | Recorte sobe de dentro do bloco ao entrar na tela, em sequência | Leve | Seção de palestrantes na Home |
| T6 | Territórios em vidro → palestrantes | 5 cards de vidro (territórios oficiais) que expandem no hover/seleção com número, título, 2 parágrafos e linha verde-água; ao selecionar, 3 palestrantes em vidro com recorte saindo do card, P&B → cor no hover, nome vazado ao fundo e plaquinha | Médio | Página Territórios / Palestrantes |
| T1 | Colunas que se expandem | Layout animado de flex; cascata de palestrantes | Leve | Home, bloco territórios |
| T2 | Card que vira palco | Shared layout (layoutId): card → painel, Esc e foco devolvido | Leve | Página Palestrantes |
| T3 | Baralho de territórios | Arrastar com mola, teclado; leque de palestrantes | Leve | Mobile-first, descoberta |
| T4 | Filtro com reorganização | Abas + FLIP (layout/popLayout) | Leve | Página Palestrantes (mais direta) |
| T5 | Órbita de palestrantes | Órbita lenta, pausa no hover e botão; estático em movimento reduzido | Médio | Destaque de território |
| S1 | Card 3D com brilho | Tilt, 3 camadas em translateZ, reflexo | Leve | Top Speakers |
| S2 | Foto que recolhe e revela a bio | clip-path + barra verde + bio | Leve | Grade de palestrantes |
| S3 | Card que vira | rotateY com mola, frente/verso | Leve | Grade compacta |
| S4 | Carrossel com foco no centro | Scroll nativo com snap + escala ligada ao scroll | Leve | 3 carrosséis da Home (PRD) |
| S5 | Card editorial do guia | Blocos entram pelas bordas, nome em máscara | Leve | Destaque e artes de divulgação |
| B1 | Botão magnético com preenchimento | Atração ao ponteiro, preenchimento a partir do ponto de entrada | Leve | CTA principal |
| B2 | Texto que rola e seta que troca | Letras em cascata, seta sai e entra | Leve | Navegação e CTAs secundários |
| B3 | Estados, contorno e brilho | Carregando → sucesso; contorno desenhado; faixa de luz | Leve | Inscrições/checkout Sympla |
| X1 | Contagem regressiva | Dígitos com rolagem vertical | Leve | Hero, Inscrições, virada de lote |
| X2 | Faixa que responde à rolagem | Velocidade e direção do scroll | Leve | Separador de seções |
| X3 | Transição de página em blocos | Grade de blocos em diagonal | Médio | Transição entre páginas |

## Garantias comuns

- Movimento reduzido: `MotionConfig reducedMotion="user"`; H3/H4 viram composições estáticas; órbita, faixa e vídeo param.
- Loops sempre com pausa e parados fora da tela; vídeo com `preload="none"`.
- Teclado: todas as interações acessíveis (Enter/Espaço, setas em T3/S4, Esc em T2).
- Testes: build e tipos ok; axe (WCAG 2.1 AA) sem violações em movimento normal e reduzido; sem erros de console/hidratação; CLS 0; interações automatizadas (seleção/cópia/persistência, T1–T4, S3, S4, B3, X3) aprovadas; capturas em 1440 px e 390 px.

## Fotos de palestrantes (grupo P)

- Recortes gerados automaticamente (remoção de fundo, modelo IS-Net) a partir das fotos de referência enviadas; arquivos em `public/media/ref/`.
- Nomes e cargos ficam como “Nome Sobrenome / Cargo · Empresa” até a confirmação oficial.
- Para produção: pedir fotos em alta resolução (mínimo 1600 px de altura, fundo liso, cintura para cima). A foto de referência 1 tem 604 px de altura e fica macia em telas grandes. O recorte pode virar etapa automática do backoffice (upload → recorte → revisão).
- Token `--ss-cutout-filter`: contorno de luz + brilho roxo + sombra, só para fotos de pessoas (nunca no logotipo).

## Conteúdo do H5

- Data: 4 e 5 de março de 2027 (PRD v2.2). Slogan “Conectando Mercados. Movimentando o Futuro” e “A maior edição do SmartSummit”: briefing de 04/12/2026.

## Territórios (T6)

- Fonte: “Smart Summit 2027 – Os territórios de conteúdo” (PDF). Ordem: 01 Investimentos, 02 Empreendedorismo e Negócios, 03 Marketing e Varejo, 04 Educação e Performance, 05 IA + Inovação.
- 1º parágrafo de cada card = texto oficial do PDF. 2º parágrafo = rascunho editorial, **pendente de aprovação**.
- Cores dos territórios (amostradas do PDF) viraram tokens `--color-ss-terr-*` e são usadas só como brilho atrás do vidro; há um seletor para desligar e ficar só com a paleta da marca.
- Palestrantes: fotos de referência recortadas (Daniel Paiva, Felipe Seligman, Marcelo Serrado, André Pivetti e uma sem nome). Distribuição por território e cargos são ilustrativos.

## Seleção aprovada (04/12/2026)

Rota `/motion-selecao` (Motion Lab · Seleção), com as 12 escolhidas: H5, H1, H2, H4 · P2, P4 · T6, T1, T4 · X1, X2, X3. Reutiliza os mesmos componentes do `/motion-lab`; a marcação “Escolher” desta página fica salva separada da do lab completo.

## Seleção final (04/12/2026)

Rota `/motion-final` (Motion Lab · Seleção final), 10 experiências: H5, H1, H2, H6, H4 · P2 · T6 · X1, X2, X3.

### Ajustes feitos direto na prévia “Seleção” e portados para o código
A prévia publicada da Seleção foi editada direto nos arquivos compilados (fora do código-fonte). Tudo foi trazido de volta para o código, para não se perder no próximo build:
- **H1:** o elemento 3D virou uma cena de dados 3D em CSS com as faces dos elementos oficiais (`_lab/dice.tsx`).
- **H5:** a sequência repete ao voltar para a tela; barra de progresso sob o contador; botão “Garanta seu ingresso” após o logo; convite “Role para descobrir” com a Seta; saída com desfoque ao rolar.
- **H6:** experiência nova (`_lab/h6.tsx`).
- **P2:** setas de navegação feitas com a Seta v.2 animada.
- **T6:** 5 palestrantes por território, botão de compartilhar, novo vidro/brilho no hover e filtro que limpa a borda dos recortes.
- **X2:** velocidade base da faixa 40 → 70.
- Estilos em `_lab/lab-extras.css`.

### Pontos a revisar nesses ajustes (diferem do guia da marca)
- O rótulo “Role para descobrir” usa caixa alta via CSS (`.h5-scroll-label`); no dado 3D, “ANOS” foi portado como “anos”.
- H6 usa cores fora da paleta (#7ff0dc, #bff7ec) e um fundo em degradê com tom intermediário.
- Na edição da X2, a faixa deixava de respeitar “movimento reduzido”; no código foi mantida a regra (parada com movimento reduzido).
