import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/* Blocos do vocabulário oficial: círculo, losango, anel (Alvo), seta, cheios. 100×100. */
const N = "var(--color-ss-navy)";
const P = "var(--color-ss-purple)";
const G = "var(--color-ss-green)";
const W = "var(--color-ss-white)";
type Face = { bg: string; art: ReactNode };
const faces: Face[] = [
  { bg: N, art: <circle cx="50" cy="50" r="34" fill={G} /> },
  { bg: P, art: <polygon points="50,0 100,50 50,100 0,50" fill={N} /> },
  { bg: P, art: <circle cx="0" cy="50" r="34" fill={G} /> },
  {
    bg: N,
    art: (
      <>
        <polygon points="36,26 58,26 78,50 56,50" fill={G} />
        <polygon points="56,50 78,50 58,74 36,74" fill="color-mix(in srgb, var(--color-ss-green) 89%, black)" />
      </>
    ),
  },
  { bg: P, art: <circle cx="50" cy="50" r="28" fill="none" stroke={G} strokeWidth="16" /> },
  { bg: N, art: <polygon points="50,6 94,50 50,94 6,50" fill={P} /> },
  { bg: G, art: <circle cx="50" cy="50" r="30" fill={N} /> },
  { bg: W, art: <circle cx="50" cy="50" r="28" fill="none" stroke={P} strokeWidth="16" /> },
  { bg: P, art: null },
  { bg: N, art: null },
];

function Cell({ f }: { f: Face }) {
  return (
    <div style={{ background: f.bg }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {f.art}
      </svg>
    </div>
  );
}

/**
 * Mosaico — grade de blocos oficiais que viram em onda, o tempo todo.
 * Determinístico (sem Math.random): mesmo resultado no servidor e no cliente.
 */
export function Mosaico({ cols = 6, rows = 4, speed, className }: { cols?: number; rows?: number; speed?: number; className?: string }) {
  const cells = Array.from({ length: cols * rows }, (_, k) => {
    const i = k % cols;
    const j = Math.floor(k / cols);
    const a = faces[(i * 3 + j * 5) % faces.length];
    let b = faces[(i * 7 + j * 2 + 3) % faces.length];
    if (b === a) b = faces[(i * 7 + j * 2 + 4) % faces.length];
    return { k: i + j, a, b, key: k };
  });
  return (
    <Live
      aria-hidden
      speed={speed}
      className={cn("ss-mosaico", className)}
      style={{ "--cols": cols, "--rows": rows } as CSSProperties}
    >
      {cells.map((c) => (
        <div key={c.key} className="ss-mosaico-cell" style={{ "--k": c.k } as CSSProperties}>
          <Cell f={c.a} />
          <Cell f={c.b} />
        </div>
      ))}
    </Live>
  );
}
