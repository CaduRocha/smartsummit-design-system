import type { Metadata, Viewport } from "next";
import { lexendExa } from "@/lib/ds/fonts";
import { MotionBoot } from "@/components/ds/motion/MotionBoot";
import { colors } from "@/lib/ds/tokens";
import "../motion-lab/_lab/lab-extras.css";

// Laboratório isolado do site: nada aqui é importado por outras rotas.
export const metadata: Metadata = {
  title: "Motion Lab · Seleção final · Smart Summit 2027",
  description: "Seleção final de experiências para a implementação do site.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: colors[0].hex };

export default function MotionFinalLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${lexendExa.variable} ss-root ss-surface-light min-h-dvh`}>
      <MotionBoot />
      {children}
    </div>;
}
