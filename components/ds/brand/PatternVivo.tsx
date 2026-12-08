import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

const PERIOD = 311 / 135; // largura do módulo ÷ altura de uma faixa, medido no arquivo oficial

/**
 * PatternVivo — o Pattern (largura livre) oficial como esteira infinita.
 * As faixas são recortes sem perdas do arquivo oficial; cada faixa corre em sentido oposto ao da vizinha
 * (`direction="opposite"`) ou todas juntas (`"same"`, mantém o desenho oficial intacto).
 * Só `transform`: sem repaint por quadro. Velocidade em px/s.
 */
export function PatternVivo({
  version = "v1",
  rows = 2,
  rowHeight = 135,
  speed = 30,
  direction = "opposite",
  pulse,
  entrance,
  className,
  children,
}: {
  version?: "v1" | "v2";
  rows?: number;
  rowHeight?: number;
  speed?: number;
  direction?: "opposite" | "same";
  pulse?: boolean;
  entrance?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const period = rowHeight * PERIOD;
  const dur = period / speed;
  return (
    <Live
      aria-hidden={children ? undefined : true}
      className={cn("ss-pattern", className)}
      data-pulse={pulse ? "" : undefined}
      data-in={entrance ? "" : undefined}
      style={{ "--row-h": `${rowHeight}px`, "--period": `${period}px`, "--dur": `${dur}s` } as CSSProperties}
    >
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="ss-pattern-row" data-dir={direction === "opposite" && r % 2 ? "rev" : undefined} style={{ "--r": r } as CSSProperties}>
          <div
            className="ss-pattern-track"
            style={{ backgroundImage: `url(${asset(`/brand/elements/derived/pattern-row-${r % 2 ? "b" : "a"}-${version}.webp`)})` }}
          />
        </div>
      ))}
      {children}
    </Live>
  );
}
