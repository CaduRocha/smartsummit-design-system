import { asset, iconMasks, type IconName } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";

/**
 * Ícone da marca em cor sólida da paleta (máscara + background).
 * tone "highlight" segue a superfície: roxo no claro, verde no escuro.
 */
const tones = {
  highlight: "bg-[var(--ss-highlight)]",
  navy: "bg-ss-navy",
  purple: "bg-ss-purple",
  green: "bg-ss-green",
  white: "bg-ss-white",
  current: "bg-current",
} as const;

export function Icon({
  name,
  tone = "highlight",
  className,
  label,
}: {
  name: IconName;
  tone?: keyof typeof tones;
  className?: string;
  label?: string;
}) {
  const url = `url(${asset(iconMasks[name])})`;
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block size-10 shrink-0", tones[tone], className)}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
