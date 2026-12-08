"use client";

import { useEffect, useRef } from "react";
import { Experience } from "./Frame";

/* Caminhos inspirados no elemento Conexão: [d, início, fim, principal] (frações da rolagem) */
const paths: [string, number, number, boolean][] = [
  ["M0 140H380a110 110 0 0 1 110 110v80a90 90 0 0 0 90 90H1200", 0, 1, true],
  ["M0 300H300a60 60 0 0 1 60 60v160a80 80 0 0 0 80 80", 0.08, 0.55, false],
  ["M560 0v120a90 90 0 0 0 90 90h210a70 70 0 0 1 70 70v140a70 70 0 0 0 70 70h200", 0.25, 0.95, false],
  ["M720 330h60a40 40 0 0 1 40 40v40h-60a40 40 0 0 1-40-40z", 0.45, 0.7, false],
  ["M0 520h180a60 60 0 0 0 60-60V0", 0.15, 0.6, false],
];
const nodes: [number, number, string][] = [
  [190, 140, "Chegada"],
  [490, 290, "Palcos"],
  [760, 210, "Conexões"],
  [880, 420, "Negócios"],
  [1110, 420, "Futuro"],
];

export function H6Stage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const main = el.querySelector<SVGPathElement>("[data-main]")!;
    const dot = el.querySelector<SVGGElement>("[data-dot]")!;
    const nodeEls = [...el.querySelectorAll<SVGGElement>("[data-node]")];
    const count = el.querySelector<HTMLElement>("[data-count]");
    const L = main.getTotalLength();
    // fração do caminho principal mais próxima de cada parada
    const fr = nodeEls.map((n) => {
      const x = +n.dataset.x!;
      const y = +n.dataset.y!;
      let best = 0;
      let bd = 1e9;
      for (let t = 0; t <= L; t += 4) {
        const p = main.getPointAtLength(t);
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bd) {
          bd = d;
          best = t;
        }
      }
      return best / L;
    });
    const set = (p: number) => {
      el.style.setProperty("--p", p.toFixed(4));
      const q = Math.min(1, Math.max(0, (p - 0.05) / 0.9));
      const pt = main.getPointAtLength(q * L);
      dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      dot.style.opacity = q > 0 && q < 1 ? "1" : "0";
      nodeEls.forEach((n, i) => n.classList.toggle("on", q >= fr[i] - 0.002));
      if (count) count.textContent = String(nodeEls.filter((n) => n.classList.contains("on")).length);
    };
    if (reduce) {
      set(1);
      return;
    }
    let raf = 0;
    let cur = 0;
    let tgt = 0;
    const calc = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      return Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height * 0.85 + vh * 0.25)));
    };
    const loop = () => {
      cur += (tgt - cur) * 0.12;
      if (Math.abs(tgt - cur) < 0.0005) cur = tgt;
      set(cur);
      raf = cur !== tgt ? requestAnimationFrame(loop) : 0;
    };
    const on = () => {
      tgt = calc();
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    on();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="h6-stage">
      <div className="h6-copy">
        <p className="h6-eyebrow">Smart Summit 2027 · 10 anos</p>
        <p className="h6-title">
          Cada conexão abre um <b>caminho.</b>
        </p>
        <p className="h6-meta">
          <span data-count="">0</span>/{nodes.length} pontos do caminho
        </p>
      </div>
      <svg className="h6-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <filter id="h6-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="g" />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {paths.map(([d], i) => (
          <path key={`t${i}`} d={d} className="h6-track" pathLength={1} />
        ))}
        {paths.map(([d, a, b, main], i) => (
          <path
            key={`l${i}`}
            d={d}
            pathLength={1}
            className="h6-line"
            style={{ "--a": a, "--b": b } as React.CSSProperties}
            {...(main ? { "data-main": "" } : {})}
          />
        ))}
        {nodes.map(([x, y, t], i) => (
          <g key={`n${i}`} className="h6-node" data-node="" data-x={x} data-y={y} transform={`translate(${x} ${y})`}>
            <circle r="16" className="h6-node-ring" />
            <circle r="7" className="h6-node-dot" />
            <text y={y > 300 ? 44 : -30} textAnchor="middle" className="h6-node-t">
              {t}
            </text>
          </g>
        ))}
        <g data-dot="" className="h6-dot">
          <circle r="14" className="h6-dot-halo" />
          <circle r="6" className="h6-dot-core" filter="url(#h6-glow)" />
        </g>
      </svg>
    </div>
  );
}

export function H6() {
  return (
    <Experience
      code="H6"
      title="Linhas que desenham o caminho"
      description="As linhas do elemento Conexão se preenchem como um caminho conforme a rolagem. Um ponto de luz percorre a linha principal e acende cada parada da jornada. Rolar para cima desfaz o traço."
      tags={["Hero", "Scroll", "Linhas"]}
      replay={false}
      lazy={false}
    >
      {() => <H6Stage />}
    </Experience>
  );
}
