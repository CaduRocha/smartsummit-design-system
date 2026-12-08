import type { ReactNode } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/** Selo — texto em órbita (caixa normal, tipografia da marca) em volta de um elemento central. */
export function Selo({
  text = "Smart Summit 2027 · 10 anos · Rio de Janeiro · ",
  size = 220,
  speed,
  className,
  children,
}: {
  text?: string;
  size?: number | string;
  speed?: number;
  className?: string;
  children?: ReactNode;
}) {
  const r = 78;
  const len = Math.round(2 * Math.PI * r);
  return (
    <Live speed={speed} className={cn("ss-selo", className)} style={{ width: size }}>
      <svg viewBox="0 0 200 200" aria-hidden>
        <defs>
          <path id="ss-selo-path" d={`M100 100 m-${r} 0 a${r} ${r} 0 1 1 ${2 * r} 0 a${r} ${r} 0 1 1 -${2 * r} 0`} />
        </defs>
        <g className="txt">
          <text fontSize="13" fontWeight="600" letterSpacing="-0.08em">
            <textPath href="#ss-selo-path" textLength={len} lengthAdjust="spacing">
              {text.repeat(1)}
            </textPath>
          </text>
        </g>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </Live>
  );
}
