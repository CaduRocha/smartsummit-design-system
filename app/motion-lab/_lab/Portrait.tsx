import { cn } from "@/lib/ds/cn";

/**
 * Retrato placeholder: silhueta genérica sobre bloco da marca.
 * Substituído pela foto real do palestrante (quadrada, ≥ 800px, PRD 7.1).
 */
const grounds = [
  "bg-ss-purple text-ss-navy",
  "bg-ss-navy text-ss-purple",
  "bg-ss-haze text-ss-navy/25",
  "bg-[color-mix(in_oklab,var(--color-ss-purple),var(--color-ss-navy)_45%)] text-ss-navy",
];

export function Portrait({ seed = 0, className, label }: { seed?: number; className?: string; label?: string }) {
  const g = grounds[seed % grounds.length];
  const shift = (seed % 3) * 6 - 6;
  return (
    <div className={cn("relative overflow-hidden", g, className)} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
        <g fill="currentColor" transform={`translate(${shift} 0)`}>
          <circle cx="50" cy="40" r="17" />
          <path d="M14 104c0-24 16-38 36-38s36 14 36 38z" />
        </g>
      </svg>
    </div>
  );
}
