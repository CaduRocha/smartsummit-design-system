"use client";

import { useEffect, useRef } from "react";

/**
 * Cena de dados 3D (CSS) com as faces dos elementos oficiais.
 * Caem e rolam ao entrar na tela; depois giram de tempos em tempos.
 * Estilos em lab-extras.css (.dz-*). Movimento reduzido: dados parados.
 */
type Face = "setan" | "seta" | "pb1" | "pb2" | "alvo" | "alvo2" | "ten";
const dice: [Face, Face, Face, Face, Face, Face][] = [
  // front, back, right, left, top, bottom
  ["setan", "pb1", "alvo", "pb2", "pb1", "alvo2"],
  ["ten", "seta", "pb2", "alvo", "pb1", "alvo"],
  ["alvo", "pb2", "pb1", "seta", "pb1", "alvo"],
  ["pb2", "alvo2", "alvo2", "pb1", "pb2", "seta"],
  ["ten", "setan", "seta", "pb1", "pb2", "alvo"],
];
const sides = ["front", "back", "right", "left", "top", "bottom"];

export function DiceScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="dz-scene" aria-hidden>
      {dice.map((faces, i) => (
        <div key={i} className={`dz dz-${i}`}>
          <div className="dz-roll">
            <div className="dz-cube">
              {faces.map((f, k) => (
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
        </div>
      ))}
    </div>
  );
}
