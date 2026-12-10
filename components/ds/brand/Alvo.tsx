import type { CSSProperties } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/**
 * Alvo — anel oficial (raio externo 77, interno 43 numa grade de 154) com 3 ondas de radar
 * e respiração do anel. Sem ponto em órbita.
 * respiro (padrão) → margem interna igual à dos arquivos oficiais: anel de 154 centrado
 *   numa caixa de 271 (≈21,6% de cada lado). Use respiro={false} só em usos decorativos sangrados.
 *  v1 → anel verde sobre a superfície
 *  v2 → anel branco sobre o box em degradê roxo → verde (gradiente linear autorizado) que desliza
 */
export function Alvo({
  version = "v1",
  size = 160,
  ripples = true,
  respiro = true,
  estatico = false,
  speed,
  className,
}: {
  version?: "v1" | "v2";
  size?: number | string;
  ripples?: boolean;
  respiro?: boolean;
  /** Sem ondas nem respiração: o anel parado. */
  estatico?: boolean;
  speed?: number;
  className?: string;
}) {
  const v2 = version === "v2";
  const style = {
    width: size,
    "--alvo-color": v2 ? "var(--color-ss-white)" : "var(--color-ss-green)",
  } as CSSProperties;
  return (
    <Live as="span" speed={speed} aria-hidden className={cn("ss-alvo", v2 && "ss-alvo-v2", estatico && "ss-alvo-estatico", className)} style={style}>
      <svg viewBox={respiro ? "-58.5 -58.5 271 271" : "0 0 154 154"}>
        {ripples && !estatico ? (
          <>
            <circle className="ripple" cx="77" cy="77" r="77" />
            <circle className="ripple ss-lite-hide" cx="77" cy="77" r="77" />
            <circle className="ripple ss-lite-hide" cx="77" cy="77" r="77" />
          </>
        ) : null}
        <circle className="ring" cx="77" cy="77" r="60" />
      </svg>
    </Live>
  );
}
