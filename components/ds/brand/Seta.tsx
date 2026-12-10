import type { CSSProperties } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/** Geometria medida no arquivo oficial seta-v2 (271×271): 6 vértices, metade de cima mais clara. */
export function SetaShape({ mono, className, style }: { mono?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 115 156"
      className={cn("ss-seta", mono && "ss-seta-mono", className)}
      style={{ width: "0.737em", ...style }}
    >
      <polygon className="up" points="0,0 65,0 115,78 50,78" />
      <polygon className="dn" points="50,78 115,78 65,156 0,156" />
    </svg>
  );
}

export type SetaVariant = "trem" | "salto" | "parada";

/**
 * Seta — o chevron da marca em movimento. Regra: a seta só se move para a frente.
 *  trem   → 3 setas acendem em onda, da esquerda para a direita (padrão)
 *  salto  → a seta sai pela direita e reentra pela esquerda
 *  parada → estática (uso em texto corrido)
 * Tamanho = font-size do elemento (1em de altura). Cor oficial; `mono` usa currentColor (botões).
 */
export function Seta({
  variant = "trem",
  count = 3,
  size,
  mono,
  speed,
  className,
}: {
  variant?: SetaVariant;
  count?: number;
  size?: string | number;
  mono?: boolean;
  speed?: number;
  className?: string;
}) {
  const n = variant === "trem" ? count : 1;
  return (
    <Live
      as="span"
      speed={speed}
      aria-hidden
      data-seta={variant}
      className={cn("ss-seta-train", className)}
      style={size ? { fontSize: typeof size === "number" ? `${size}px` : size } : undefined}
    >
      {Array.from({ length: n }, (_, i) => (
        <SetaShape key={i} mono={mono} style={{ "--i": i } as CSSProperties} />
      ))}
    </Live>
  );
}
