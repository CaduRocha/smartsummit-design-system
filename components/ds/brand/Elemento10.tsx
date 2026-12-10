import Image from "next/image";
import { asset, elements } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import { Alvo } from "./Alvo";
import { Live } from "./Live";
import { Selo } from "./Selo";

/** Elemento 10 anos — o 3D oficial sobre o Alvo parado; só o texto do selo gira. */
export function Elemento10({ className, speed }: { className?: string; speed?: number }) {
  return (
    <Live speed={speed} className={cn("relative aspect-square w-full", className)}>
      <div className="absolute inset-[18%] grid place-items-center">
        <Alvo respiro={false} estatico size="100%" className="opacity-60" />
      </div>
      <Selo size="100%" className="absolute inset-0 text-ss-green" />
      <div className="absolute inset-[24%]">
        <Image
          src={asset(elements.elemento3d)}
          alt="Elemento 3D da edição de 10 anos"
          fill
          sizes="(min-width:1024px) 30vw, 70vw"
          className="object-contain [filter:var(--ss-depth-filter)]"
          priority
        />
      </div>
    </Live>
  );
}
