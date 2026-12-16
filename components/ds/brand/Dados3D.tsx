import type { CSSProperties } from "react";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

/**
 * Dados 3D — os cubos da edição de 10 anos (faces oficiais: Pattern, Seta, Alvo e "10 anos").
 * Mesma composição do Hero "Tipografia cinemática", agora em loop contínuo, só CSS 3D.
 *  giro  → o grupo flutua e cada cubo gira no próprio eixo, sem parar
 *  queda → os cubos caem, quicam, se espalham pelo palco e recomeçam
 * `single` → um cubo só, centralizado, girando (selo/acento de bloco). Use com variant "giro".
 * Faces reaproveitam .dz-f/.f-* (lab-extras.css). Movimento reduzido: cubos parados na composição.
 */
type Face = "setan" | "seta" | "pb1" | "pb2" | "alvo" | "alvo2" | "ten";
type Dado = {
  faces: [Face, Face, Face, Face, Face, Face]; // front, back, right, left, top, bottom
  s: number; x: number; y: number; rx: number; ry: number; rz: number;
  dur: number; dir: 1 | -1; axis: "x" | "y"; d: number;
  sx: number; sy: number; fx: number; extra?: boolean;
};
const sides = ["front", "back", "right", "left", "top", "bottom"];

const DADOS: Dado[] = [
  { faces: ["setan", "pb1", "alvo", "pb2", "pb1", "alvo2"], s: 40, x: 2, y: 8, rx: -18, ry: 32, rz: -4, dur: 14, dir: 1, axis: "y", d: 0, sx: -16, sy: 26, fx: -10 },
  { faces: ["ten", "seta", "pb2", "alvo", "pb1", "alvo"], s: 34, x: 52, y: 2, rx: -14, ry: -28, rz: 6, dur: 11, dir: -1, axis: "y", d: 0.18, sx: 20, sy: -2, fx: 14 },
  { faces: ["alvo", "pb2", "pb1", "seta", "pb1", "alvo"], s: 21, x: 36, y: 44, rx: -24, ry: 38, rz: 10, dur: 9, dir: 1, axis: "x", d: 0.36, sx: -30, sy: 34, fx: 4 },
  { faces: ["pb2", "alvo2", "alvo2", "pb1", "pb2", "seta"], s: 30, x: 58, y: 46, rx: -16, ry: -36, rz: -8, dur: 12, dir: -1, axis: "x", d: 0.52, sx: 24, sy: 22, fx: 20 },
  { faces: ["ten", "setan", "seta", "pb1", "pb2", "alvo"], s: 16, x: 76, y: 78, rx: -22, ry: 30, rz: 12, dur: 8, dir: 1, axis: "y", d: 0.7, sx: 10, sy: 10, fx: 26 },
  { faces: ["pb1", "alvo2", "ten", "seta", "pb2", "alvo"], s: 13, x: 14, y: 62, rx: -20, ry: 24, rz: -10, dur: 7, dir: -1, axis: "y", d: 0.86, sx: -34, sy: 18, fx: -18, extra: true },
  { faces: ["seta", "pb2", "pb1", "ten", "alvo2", "pb1"], s: 11, x: 30, y: 2, rx: -12, ry: -30, rz: 8, dur: 6, dir: 1, axis: "x", d: 1.0, sx: -20, sy: -6, fx: -6, extra: true },
  { faces: ["alvo2", "pb1", "setan", "pb2", "ten", "alvo"], s: 12, x: 86, y: 30, rx: -18, ry: 40, rz: -6, dur: 7.5, dir: -1, axis: "y", d: 1.14, sx: 8, sy: -10, fx: 30, extra: true },
];

/** Um cubo só, centralizado no palco (faces Seta, Alvo e Pattern). */
const UM: Dado = { faces: ["seta", "alvo", "pb1", "alvo2", "pb2", "setan"], s: 50, x: 25, y: 22, rx: -18, ry: 32, rz: -4, dur: 9, dir: 1, axis: "y", d: 0, sx: 0, sy: 0, fx: 0 };

export function Dados3D({
  variant = "giro",
  single,
  speed,
  className,
}: {
  variant?: "giro" | "queda";
  /** um cubo só, girando */
  single?: boolean;
  speed?: number;
  className?: string;
}) {
  const list = single ? [UM] : variant === "giro" ? DADOS.filter((d) => !d.extra) : DADOS;
  return (
    <Live speed={speed} aria-hidden data-dados={variant} data-single={single ? "" : undefined} className={cn("ss-dados", className)}>
      <div className="ss-dados-stage">
        {list.map((d, i) => (
          <div
            key={i}
            className="ss-dado"
            style={
              {
                "--s": d.s, left: `${d.x}%`, top: `${d.y}%`,
                "--rx": `${d.rx}deg`, "--ry": `${d.ry}deg`, "--rz": `${d.rz}deg`,
                "--dur": `${d.dur}s`, "--dir": d.dir, "--d": `${d.d}s`,
                "--sx": `${d.sx}cqw`, "--sy": `${d.sy}cqw`, "--fx": `${d.fx}cqw`,
              } as CSSProperties
            }
          >
            <div className={cn("ss-dado-cube", d.axis === "x" ? "ss-dado-ax" : "ss-dado-ay")}>
              {d.faces.map((f, k) => (
                <span key={k} className={`dz-f dz-${sides[k]} f-${f}`}>
                  {f === "ten" ? (
                    <>
                      <b>10</b>
                      <i>anos</i>
                    </>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Live>
  );
}
