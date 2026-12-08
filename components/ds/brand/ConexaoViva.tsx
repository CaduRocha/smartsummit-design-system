import Image from "next/image";
import type { CSSProperties } from "react";
import { asset } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import { Live } from "./Live";

const mask = (u: string) => ({ maskImage: `url(${u})`, WebkitMaskImage: `url(${u})` }) as CSSProperties;

/**
 * ConexaoViva — arquivo oficial "Conexão" + pulsos de luz percorrendo só as linhas
 * (máscara extraída do próprio arquivo). Três pulsos defasados, velocidades diferentes.
 */
export function ConexaoViva({ speed, className }: { speed?: number; className?: string }) {
  const m = mask(asset("/brand/elements/derived/conexao-linhas.png"));
  return (
    <Live aria-hidden speed={speed} className={cn("ss-conexao", className)}>
      <Image src={asset("/brand/elements/conexao.webp")} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" />
      <span className="ss-conexao-luz" style={{ ...m, "--d": "0s" } as CSSProperties} />
      <span className="ss-conexao-luz" style={{ ...m, "--d": "-1.9s", animationDuration: "6.4s" } as CSSProperties} />
      <span className="ss-conexao-luz ss-lite-hide" style={{ ...m, "--d": "-3.6s", animationDuration: "4.1s" } as CSSProperties} />
    </Live>
  );
}
