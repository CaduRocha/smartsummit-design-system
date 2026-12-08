"use client";

import { useEffect, useState } from "react";

const KEY = "ss-tags";

let current = true;
let ready = false;
const subs = new Set<() => void>();
function init() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  try {
    current = localStorage.getItem(KEY) !== "off";
  } catch {}
  document.documentElement.setAttribute("data-ss-tags", current ? "on" : "off");
}
function setCurrent(v: boolean) {
  current = v;
  document.documentElement.setAttribute("data-ss-tags", v ? "on" : "off");
  try {
    localStorage.setItem(KEY, v ? "on" : "off");
  } catch {}
  subs.forEach((f) => f());
}

/** Preferência compartilhada (header + painel Motion): publica em <html data-ss-tags="on|off">. */
export function useTags() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    init();
    setOn(current);
    const f = () => setOn(current);
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  }, []);
  return [on, setCurrent] as const;
}

/** Botão do header: mostrar/ocultar nomes dos blocos. */
export function TagsToggle() {
  const [on, set] = useTags();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Nomes dos blocos"
      onClick={() => set(!on)}
      className="ss-focus inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap px-2 sm:px-3 text-ss-caption font-semibold text-[var(--ss-fg)] hover:bg-[var(--ss-line)]"
    >
      <span aria-hidden className={`relative inline-block h-4 w-8 transition-colors ${on ? "bg-ss-green" : "bg-[var(--ss-line)]"}`}>
        <span className={`absolute top-0.5 h-3 w-3 bg-ss-navy transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </span>
      <span className="sm:hidden">Nomes</span>
      <span className="hidden sm:inline">Nomes dos blocos</span>
    </button>
  );
}

const isCell = (el: Element | null) => {
  const p = el?.parentElement;
  if (!p) return false;
  const d = getComputedStyle(p).display;
  return (d.includes("grid") || d.includes("flex")) && p.children.length > 1;
};

/**
 * Etiquetas — escreve o nome de cada bloco no canto (data-tag), para referenciar.
 * Seções: "05 · Buttons". Blocos: "05.2 · título do bloco" (célula de grade/flex que contém um h3).
 * Quem já tem data-tag explícito mantém o nome e entra na numeração.
 */
export function Etiquetas({ sections }: { sections: readonly { id: string; label: string }[] }) {
  useEffect(() => {
    const run = () => {
      sections.forEach((s, i) => {
        const sec = document.getElementById(s.id);
        if (!sec) return;
        const n = String(i + 1).padStart(2, "0");
        sec.setAttribute("data-tag", `${n} · ${s.label}`);
        let k = 0;
        const seen = new Set<Element>();
        sec.querySelectorAll<HTMLElement>("h3, [data-tag-name]").forEach((h) => {
          const named = h.hasAttribute("data-tag-name");
          if (!named && h.closest("[data-tag-name]")) return;
          const name = (named ? h.getAttribute("data-tag-name") : h.textContent)?.trim().replace(/\s+/g, " ");
          if (!name) return;
          let blk: Element | null = named ? h : h.parentElement;
          while (blk && blk !== sec && !isCell(blk)) blk = blk.parentElement;
          if (!blk || blk === sec || seen.has(blk)) return;
          seen.add(blk);
          k += 1;
          blk.setAttribute("data-tag", `${n}.${k} · ${name.length > 46 ? name.slice(0, 44) + "…" : name}`);
        });
      });
    };
    const t = window.setTimeout(run, 400);
    let timer: number | undefined;
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 500);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(timer);
      mo.disconnect();
    };
  }, [sections]);
  return null;
}
