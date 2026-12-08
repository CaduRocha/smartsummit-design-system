"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes } from "react";

/**
 * Live — raiz de todo elemento animado da marca.
 * Marca [data-ss-anim] (o CSS desliga com movimento reduzido) e alterna data-live="on|off"
 * conforme o elemento está na tela, para pausar loops fora da viewport.
 */
export function Live<T extends ElementType = "div">({
  as,
  speed,
  style,
  children,
  ...props
}: { as?: T; speed?: number } & Omit<HTMLAttributes<HTMLElement>, "style"> & { style?: CSSProperties } & Record<string, unknown>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => el.setAttribute("data-live", e.isIntersecting ? "on" : "off"),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      data-ss-anim=""
      data-live="on"
      {...props}
      style={speed ? ({ ...style, "--ss-live-speed": speed } as CSSProperties) : style}
    >
      {children}
    </Tag>
  );
}
