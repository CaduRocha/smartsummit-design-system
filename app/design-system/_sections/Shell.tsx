"use client";

import { MotionProvider } from "@/components/ds/motion/MotionProvider";
import { MotionControls } from "@/components/ds/motion/MotionControls";
import { Etiquetas, TagsToggle } from "@/components/ds/motion/Etiquetas";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/ds/cn";
import { BrandLogo } from "@/components/ds";
import { sections } from "./nav";

/** Barra superior + navegação de âncoras (lateral no desktop, trilho horizontal no mobile). */
export function Shell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string>(sections[0].id);
  const rail = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // mantém o item ativo visível no trilho mobile
  useEffect(() => {
    const el = rail.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  const groups = [...new Set(sections.map((s) => s.group))];

  return (
    <MotionProvider>
      <MotionControls />
      <Etiquetas sections={sections} />
      <a
        href="#conteudo"
        className="ss-focus sr-only z-[60] bg-ss-green px-4 py-3 font-semibold text-ss-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <header className="ss-surface-light sticky top-0 z-40 border-b border-[var(--ss-line)]">
        <div className="flex h-16 items-center justify-between gap-4 px-ss-gutter">
          <div className="flex items-center gap-4">
            <BrandLogo variant="vertical" surface="light" width={150} priority />
            <span aria-hidden className="hidden h-6 w-px bg-[var(--ss-line)] sm:block" />
            <span className="hidden text-ss-small sm:block">
              <b>Design System</b> · v2.0
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TagsToggle />
            <span className="hidden text-ss-caption text-[var(--ss-fg-muted)] sm:block">{sections.length} seções</span>
          </div>
        </div>
        <motion.div aria-hidden className="ss-gradient-linear h-0.5 origin-left" style={{ scaleX: progress }} />
        <nav aria-label="Seções do design system (mobile)" className="lg:hidden">
          <div ref={rail} className="flex gap-1 overflow-x-auto px-ss-gutter py-2 [scrollbar-width:none]">
            {sections.map((s) => (
              <a
                key={s.id}
                data-id={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={cn(
                  "ss-focus inline-flex h-10 shrink-0 items-center px-3 text-ss-caption transition-colors",
                  active === s.id ? "bg-ss-navy font-semibold text-ss-white" : "text-[var(--ss-fg-muted)] hover:text-[var(--ss-fg)]",
                )}
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      </header>
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="ss-surface-light hidden border-r border-[var(--ss-line)] lg:block">
          <nav aria-label="Seções do design system" className="sticky top-[4.125rem] max-h-[calc(100dvh-4.125rem)] overflow-y-auto px-5 py-8">
            {groups.map((g) => (
              <div key={g} className="mb-6">
                <p className="mb-2 px-3 text-ss-small font-semibold text-ss-purple">{g}</p>
                <ul className="ml-3 border-l border-[var(--ss-line)]">
                  {sections
                    .filter((s) => s.group === g)
                    .map((s) => {
                      const on = active === s.id;
                      return (
                        <li key={s.id}>
                          <a
                            href={`#${s.id}`}
                            aria-current={on ? "true" : undefined}
                            className={cn(
                              "ss-focus group relative flex h-11 items-center pl-5 pr-3 text-[1rem] transition-[color,background-color,padding] duration-200",
                              on
                                ? "bg-ss-mist font-semibold text-ss-navy"
                                : "text-[var(--ss-fg-muted)] hover:bg-ss-mist hover:pl-6 hover:text-ss-purple",
                            )}
                          >
                            {on ? (
                              <motion.span layoutId="ds-nav-ind" aria-hidden className="absolute inset-y-2 -left-px w-0.5 bg-ss-green" />
                            ) : (
                              <span aria-hidden className="absolute inset-y-3 -left-px w-0.5 origin-center scale-y-0 bg-ss-purple transition-transform duration-200 group-hover:scale-y-100" />
                            )}
                            {s.label}
                          </a>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <main id="conteudo" className="min-w-0 [&>section]:scroll-mt-28 lg:[&>section]:scroll-mt-16">
          {children}
        </main>
      </div>
    </MotionProvider>
  );
}
