import type { CSSProperties } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/**
 * Alvo — anel oficial (raio externo 77, interno 43 numa grade de 154) com 3 ondas de radar,
 * respiração do anel e um ponto em órbita.
 *  v1 → anel verde sobre a superfície
 *  v2 → anel branco sobre o box em degradê roxo → verde (gradiente linear autorizado) que desliza
 */
export function Alvo({
  version = "v1",
  size = 160,
  ripples = true,
  speed,
  className,
}: {
  version?: "v1" | "v2";
  size?: number | string;
  ripples?: boolean;
  speed?: number;
  className?: string;
}) {
  const v2 = version === "v2";
  const style = {
    width: size,
    "--alvo-color": v2 ? "var(--color-ss-white)" : "var(--color-ss-green)",
    "--alvo-dot": v2 ? "var(--color-ss-purple)" : "var(--color-ss-navy)",
  } as CSSProperties;
  return (
    <Live as="span" speed={speed} aria-hidden className={cn("ss-alvo", v2 && "ss-alvo-v2 p-[14%]", className)} style={style}>
      <svg viewBox="0 0 154 154">
        {ripples ? (
          <>
            <circle className="ripple" cx="77" cy="77" r="77" />
            <circle className="ripple ss-lite-hide" cx="77" cy="77" r="77" />
            <circle className="ripple ss-lite-hide" cx="77" cy="77" r="77" />
          </>
        ) : null}
        <circle className="ring" cx="77" cy="77" r="60" />
        <g className="orbit">
          <circle className="dot" cx="77" cy="17" r="7" />
        </g>
      </svg>
    </Live>
  );
}
