/**
 * Smart Summit 2027 — tokens consumidos por JavaScript.
 * Visual: styles/ds-tokens.css é a fonte da verdade. Este arquivo espelha apenas
 * o que o JS precisa (motion) e os metadados exibidos na documentação.
 * scripts/check-tokens.mjs garante que os hex daqui batem com o CSS.
 */

export const colors = [
  {
    name: "Navy",
    token: "--color-ss-navy",
    hex: "#000049",
    print: "#12293e",
    role: "Base institucional: texto em fundos claros e superfície escura principal.",
  },
  {
    name: "Purple",
    token: "--color-ss-purple",
    hex: "#4e008e",
    print: "#59358c",
    role: "Superfície de apoio, blocos e destaques em fundo claro.",
  },
  {
    name: "Green",
    token: "--color-ss-green",
    hex: "#40c1ac",
    print: "#38b6ab / #299d8f",
    role: "Exclusivo para destaques: palavras, botões, contornos e elementos.",
  },
  {
    name: "White",
    token: "--color-ss-white",
    hex: "#ffffff",
    print: "#ffffff",
    role: "Superfície clara e texto sobre fundos escuros.",
  },
] as const;

export const typeScale = [
  { token: "display-xl", cls: "text-ss-display-xl", sample: "Dez anos", note: "Hero" },
  { token: "display", cls: "text-ss-display", sample: "Conexões que movem", note: "Abertura de seção" },
  { token: "h1", cls: "text-ss-h1", sample: "Investimentos e negócios", note: "Título de página" },
  { token: "h2", cls: "text-ss-h2", sample: "Programação do evento", note: "Título de bloco" },
  { token: "h3", cls: "text-ss-h3", sample: "Território e trilha", note: "Título de card" },
  { token: "lead", cls: "text-ss-lead", sample: "Texto de abertura com respiro.", note: "Intro" },
  { token: "body", cls: "text-ss-body", sample: "Texto corrido em Light.", note: "Padrão" },
  { token: "small", cls: "text-ss-small", sample: "Informação de apoio.", note: "Apoio" },
  { token: "caption", cls: "text-ss-caption", sample: "Legenda e metadados.", note: "Mínimo" },
] as const;

/**
 * Motion (compatibilidade): mesmos valores de components/ds/motion/tokens.ts,
 * em segundos, para os componentes que já usam motionTokens.
 */
export const motionTokens = {
  ease: {
    out: [0.16, 1, 0.3, 1] as const,
    inOut: [0.65, 0, 0.35, 1] as const,
  },
  duration: { fast: 0.22, base: 0.45, slow: 0.8, cinematic: 1.2 },
  distance: { sm: 12, md: 24, lg: 48 },
  stagger: { tight: 0.05, base: 0.08 },
  spring: { soft: { type: "spring", stiffness: 120, damping: 20, mass: 0.6 } as const },
} as const;

export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;
