/**
 * DADOS DE EXEMPLO — apenas para testar movimento.
 * Territórios e palestrantes reais virão do backoffice (Território/Trilha, Palestrantes).
 * Nenhum nome aqui representa pessoa ou tema confirmado.
 */
import { elements } from "@/lib/ds/assets";

export type Tone = "navy" | "purple" | "light";

export type Territory = {
  id: string;
  name: string;
  short: string;
  tone: Tone;
  art: string;
  speakers: Speaker[];
};
export type Speaker = { id: string; first: string; last: string; role: string; category: string; seed: number };

const categories = ["Top Speaker", "Palestrante", "Palestrante", "Mediador"];

function speakersFor(t: number): Speaker[] {
  return [1, 2, 3, 4].map((i) => ({
    id: `t${t}-s${i}`,
    first: "Palestrante",
    last: `${String.fromCharCode(64 + t)}${i}`,
    role: "Cargo · Empresa",
    category: categories[i - 1],
    seed: t * 7 + i,
  }));
}

export const territories: Territory[] = [
  { id: "ta", name: "Território A", short: "A", tone: "purple", art: elements.patternBoxV1, speakers: speakersFor(1) },
  { id: "tb", name: "Território B", short: "B", tone: "navy", art: elements.alvoV2, speakers: speakersFor(2) },
  { id: "tc", name: "Território C", short: "C", tone: "light", art: elements.setaRoxo, speakers: speakersFor(3) },
  { id: "td", name: "Território D", short: "D", tone: "navy", art: elements.patternBoxV2, speakers: speakersFor(4) },
];

export const allSpeakers = territories.flatMap((t) => t.speakers.map((s) => ({ ...s, territory: t })));

export const SAMPLE_NOTE = "Territórios e palestrantes de exemplo, só para testar o movimento.";

/** Data oficial do evento (PRD / descrição do projeto). Horário de abertura ainda não definido. */
export const EVENT_START = new Date("2027-03-04T00:00:00-03:00");
