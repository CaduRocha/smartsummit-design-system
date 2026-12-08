import Image from "next/image";
import { asset, logos, type LogoKey } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";

/**
 * BrandLogo — sempre o arquivo oficial, sem recolorir, recortar, sombra ou outline.
 * Prioridade: assinatura especial de 10 anos. A versão é escolhida pelo fundo.
 * Apenas a largura é controlada; a proporção vem do arquivo (sem distorção).
 */
type Props =
  | { variant?: "horizontal" | "vertical"; surface: "light" | "dark"; width?: number; className?: string; priority?: boolean }
  | { variant: "reduzida"; surface: "dark"; width?: number; className?: string; priority?: boolean };

const MIN_WIDTH = { horizontal: 160, vertical: 120, reduzida: 40 } as const;

export function BrandLogo({ variant = "horizontal", surface, width, className, priority }: Props) {
  const key = `${variant}-${surface}` as LogoKey;
  const file = logos[key];
  const w = Math.max(width ?? (variant === "horizontal" ? 320 : variant === "vertical" ? 260 : 64), MIN_WIDTH[variant]);
  const h = Math.round((w * file.h) / file.w);
  return (
    <Image
      src={asset(file.src)}
      width={w}
      height={h}
      priority={priority}
      alt="Smart Summit 2027 — 10 anos"
      draggable={false}
      className={cn("block h-auto max-w-full select-none", className)}
      style={{ width: w }}
    />
  );
}
