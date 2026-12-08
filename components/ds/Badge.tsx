import type { HTMLAttributes } from "react";
import { cn } from "@/lib/ds/cn";

export type BadgeTone = "green" | "purple" | "navy" | "outline" | "white";

const tones: Record<BadgeTone, string> = {
  green: "bg-ss-green text-ss-navy",
  purple: "bg-ss-purple text-ss-white",
  navy: "bg-ss-navy text-ss-white",
  white: "bg-ss-white text-ss-navy",
  outline: "border border-[var(--ss-line)] text-[var(--ss-fg)]",
};

/** Badge — rótulo curto em caixa normal (nunca tudo em maiúsculas). */
export function Badge({
  tone = "outline",
  dot,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone; dot?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-2 rounded-ss-xs px-2.5 text-ss-caption font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}
