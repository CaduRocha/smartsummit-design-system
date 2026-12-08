import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/ds/cn";
import { TextReveal } from "./motion/effects";
import { ScrollFade } from "./motion/primitives";

/* Container — largura máxima e gutter fluido. */
export function Container({ className, wide, ...props }: HTMLAttributes<HTMLDivElement> & { wide?: boolean }) {
  return (
    <div
      className={cn("mx-auto w-full px-ss-gutter", wide ? "max-w-[96rem]" : "max-w-ss", className)}
      {...props}
    />
  );
}

/* Surface — define o contexto (cor de fundo, texto, linhas, foco) para os filhos. */
export type SurfaceTone = "light" | "mist" | "dark" | "purple";
const tones: Record<SurfaceTone, string> = {
  light: "ss-surface-light",
  mist: "ss-surface-mist",
  dark: "ss-surface-dark",
  purple: "ss-surface-purple",
};

export function Surface({
  tone = "light",
  as: Tag = "section",
  padded = true,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: SurfaceTone; as?: "section" | "div" | "header" | "footer"; padded?: boolean }) {
  return (
    <Tag data-surface={tone} className={cn(tones[tone], padded && "py-ss-section", "relative", className)} {...props}>
      {children}
    </Tag>
  );
}

/* SectionHeading — sobretítulo, título (com **destaques** em SemiBold) e descrição. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  size = "h1",
  as = "h2",
  className,
  aside,
  id,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "start" | "center";
  size?: "display" | "h1" | "h2";
  as?: "h1" | "h2" | "h3";
  className?: string;
  aside?: ReactNode;
}) {
  const sizeCls = { display: "text-ss-display", h1: "text-ss-h1", h2: "text-ss-h2" }[size];
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("flex max-w-3xl flex-col gap-4", align === "center" && "items-center")}>
        {eyebrow ? (
          <ScrollFade delay={0}>
            <p className="flex items-center gap-3 text-ss-small font-semibold text-[var(--ss-highlight)]">
              <span aria-hidden className="h-0.5 w-8 bg-ss-green" />
              {eyebrow}
            </p>
          </ScrollFade>
        ) : null}
        <TextReveal id={id} as={as} text={title} className={cn(sizeCls, "text-[var(--ss-fg)]")} />
        {description ? <ScrollFade delay={0.25} className="max-w-ss-prose text-ss-lead text-[var(--ss-fg-muted)]">{description}</ScrollFade> : null}
      </div>
      {aside}
    </div>
  );
}
