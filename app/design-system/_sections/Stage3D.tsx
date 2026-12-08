"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { asset, elements } from "@/lib/ds/assets";
import { cn } from "@/lib/ds/cn";
import { TiltLayer, useTilt } from "@/components/ds";

/**
 * Palco 3D híbrido: o render tridimensional OFICIAL (elemento especial 10 anos)
 * em camadas com profundidade real (preserve-3d + translateZ), inclinação ao
 * ponteiro e parallax de scroll. Sem WebGL: o asset oficial já é um render 3D.
 * Reduced motion → composição estática (fallback).
 */
export function Stage3D({ className, scrollParallax = true }: { className?: string; scrollParallax?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, sx, sy, handlers, reduce } = useTilt(9);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, -6]);

  return (
    <div
      ref={ref}
      {...handlers}
      className={cn("relative aspect-square w-full touch-pan-y [perspective:1200px]", className)}
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
      >
        {/* camada de fundo: boxes oficiais */}
        <TiltLayer depth={-30} sx={sx} sy={sy} className="absolute left-[4%] top-[10%] w-[26%]">
          <Image src={asset(elements.patternBoxV2)} alt="" width={271} height={271} className="w-full opacity-90" />
        </TiltLayer>
        <TiltLayer depth={-50} sx={sx} sy={sy} className="absolute bottom-[6%] right-[4%] w-[22%]">
          <Image src={asset(elements.setaNavy)} alt="" width={271} height={271} className="w-full outline outline-1 outline-white/15" />
        </TiltLayer>
        <TiltLayer depth={-10} sx={sx} sy={sy} className="absolute bottom-[14%] left-[10%] w-[18%]">
          <Image src={asset(elements.alvoV2)} alt="" width={271} height={271} className="w-full" />
        </TiltLayer>

        {/* render 3D oficial, camada principal */}
        <TiltLayer depth={60} sx={sx} sy={sy} className="absolute inset-[6%]">
          <motion.div style={scrollParallax && !reduce ? { y: drift, rotate: spin } : undefined} className="h-full w-full">
            <motion.div
              className="h-full w-full"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
            >
              <Image
                src={asset(elements.elemento3d)}
                alt=""
                width={919}
                height={864}
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="h-full w-full object-contain [filter:var(--ss-depth-filter)]"
              />
            </motion.div>
          </motion.div>
        </TiltLayer>
      </motion.div>
    </div>
  );
}
