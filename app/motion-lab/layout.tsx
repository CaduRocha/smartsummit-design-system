import type { Metadata, Viewport } from "next";
import { lexendExa } from "@/lib/ds/fonts";
import { MotionBoot } from "@/components/ds/motion/MotionBoot";
import { colors } from "@/lib/ds/tokens";
import "./_lab/lab-extras.css";

// Laboratório isolado do site: nada aqui é importado por outras rotas.
export const metadata: Metadata = {
  title: "Motion Lab · Smart Summit 2027",
  description: "Experiências de movimento para escolher antes de implementar no site.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: colors[0].hex };

export default function MotionLabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${lexendExa.variable} ss-root ss-surface-light min-h-dvh`}>
      <MotionBoot />
      {children}
    </div>;
}
