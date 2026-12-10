import type { CSSProperties } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/*
 * Geometria do arquivo oficial "Conexão" (812×271), redesenhada em vetor para não pixelar
 * em telas grandes/retina. Corredores de 75, folha central de 50 e curvas concêntricas
 * (centro 293,140; raios 25 e 100).
 */
const PATHS = [
  "M0 40H193V0",
  "M268 0V40H293A100 100 0 0 1 393 140V165H812",
  "M0 115H193V140A100 100 0 0 0 293 240H318V271",
  "M268 115H293A25 25 0 0 1 318 140V165H293A25 25 0 0 1 268 140Z",
  "M393 271V240H812",
];

/* Pulsos de luz que percorrem só as linhas: [caminho, atraso, duração]. */
const PULSOS: [number, string, string][] = [
  [1, "0s", "5.2s"],
  [2, "-1.9s", "6.4s"],
  [4, "-3.6s", "4.1s"],
  [0, "-1s", "3.2s"],
  [3, "-2.4s", "3.8s"],
];

/**
 * ConexaoViva — arquivo oficial "Conexão" em SVG (degradê linear + linhas) com pulsos de
 * luz percorrendo só as linhas. Nítido em qualquer largura.
 */
export function ConexaoViva({
  speed,
  anchor = "center",
  className,
}: {
  speed?: number;
  /** Onde o desenho se ancora quando a caixa tem outra proporção (recorte sem distorcer). */
  anchor?: "center" | "top-left";
  className?: string;
}) {
  return (
    <Live aria-hidden speed={speed} className={cn("ss-conexao", className)}>
      <svg viewBox="0 0 812 271" preserveAspectRatio={anchor === "top-left" ? "xMinYMin slice" : "xMidYMid slice"}>
        <defs>
          <linearGradient id="ss-conexao-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--color-ss-purple)" />
            <stop offset="1" stopColor="var(--color-ss-green)" />
          </linearGradient>
        </defs>
        <rect width="812" height="271" fill="url(#ss-conexao-grad)" />
        {PATHS.map((d) => (
          <path key={d} className="linha" d={d} />
        ))}
        {PULSOS.map(([i, d, dur], k) => (
          <path
            key={k}
            className={cn("luz", k > 1 && "ss-lite-hide")}
            d={PATHS[i]}
            pathLength={1000}
            style={{ "--d": d, "--dur": dur } as CSSProperties}
          />
        ))}
      </svg>
    </Live>
  );
}
