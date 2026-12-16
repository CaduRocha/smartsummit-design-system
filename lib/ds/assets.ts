/**
 * Caminhos dos arquivos oficiais da marca (public/brand) e mídias do evento (public/media).
 * NEXT_PUBLIC_ASSET_BASE permite servir o build estático em subcaminho (preview).
 */
const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
export const asset = (path: string) => `${base}${path}`;

export const logos = {
  "horizontal-light": { src: "/brand/logo/horizontal-10anos-light.webp", w: 2000, h: 236 },
  "horizontal-dark": { src: "/brand/logo/horizontal-10anos-dark.webp", w: 2000, h: 235 },
  "vertical-light": { src: "/brand/logo/vertical-10anos-light.webp", w: 1400, h: 346 },
  "vertical-dark": { src: "/brand/logo/vertical-10anos-dark.webp", w: 1400, h: 346 },
  "reduzida-dark": { src: "/brand/logo/reduzida-dark.webp", w: 217, h: 201 },
} as const;
export type LogoKey = keyof typeof logos;

export const elements = {
  patternBoxV1: "/brand/elements/pattern-box-v1.webp",
  patternBoxV2: "/brand/elements/pattern-box-v2.webp",
  alvoV1: "/brand/elements/alvo-v1.webp",
  alvoV2: "/brand/elements/alvo-v2.webp",
  conexao: "/brand/elements/conexao.webp",
  setaRoxo: "/brand/elements/seta-v2-roxo.webp",
  setaNavy: "/brand/elements/seta-v2-navy.webp",
  patternLivreV1: "/brand/elements/pattern-livre-v1.webp",
  patternLivreV2: "/brand/elements/pattern-livre-v2.webp",
  elemento3d: "/brand/3d/elemento-10anos.webp",
  gradienteFormaLivre: "/brand/gradients/forma-livre.webp",
} as const;

export const icons = {
  conversa: "/brand/icons/conversa.webp",
  agenda: "/brand/icons/agenda.webp",
  parceria: "/brand/icons/parceria.webp",
  pessoa: "/brand/icons/pessoa.webp",
  energia: "/brand/icons/energia.webp",
} as const;

/** Máscaras dos ícones (forma + furos) para pintar em cor sólida da paleta. */
export const iconMasks = {
  conversa: "/brand/icons/mask/conversa.webp",
  agenda: "/brand/icons/mask/agenda.webp",
  parceria: "/brand/icons/mask/parceria.webp",
  pessoa: "/brand/icons/mask/pessoa.webp",
  energia: "/brand/icons/mask/energia.webp",
} as const;
export type IconName = keyof typeof iconMasks;

/** Fotos reais da edição 2025 (legendadas como tal na página). */
export const media = {
  apresentadora: "/media/apresentadora.webp",
  palcoLuzes: "/media/palco-luzes.webp",
  plateiaCelulares: "/media/plateia-celulares.webp",
  auditorio: "/media/auditorio.webp",
  painelInfluencia: "/media/painel-influencia.webp",
  plateia: "/media/plateia.webp",
  painelEconomia: "/media/painel-economia-rio.webp",
  refRecorte1: "/media/ref/ref-1-recorte.webp",
  refAndre: "/media/ref/andre-pivetti.webp",
  refDaniel: "/media/ref/daniel-paiva.webp",
  refFelipe: "/media/ref/felipe-seligman.webp",
  refMarcelo: "/media/ref/marcelo-serrado.webp",
  refRecorte2: "/media/ref/ref-2-recorte.webp",
  palestrante1: "/media/speakers/palestrante-1.jpg",
  palestrante2: "/media/speakers/palestrante-2.jpg",
  palestrante3: "/media/speakers/palestrante-3.jpg",
  palestrante4: "/media/speakers/palestrante-4.jpg",
  palestrante5: "/media/speakers/palestrante-5.jpg",
  palestrante6: "/media/speakers/palestrante-6.jpg",
  palestrante7: "/media/speakers/palestrante-7.jpg",
  aftermovie: "/media/aftermovie-2025.mp4",
  aftermoviePoster: "/media/aftermovie-poster.webp",
} as const;
