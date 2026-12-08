import type { Metadata, Viewport } from "next";
import { lexendExa } from "@/lib/ds/fonts";
import { MotionBoot } from "@/components/ds/motion/MotionBoot";
import { colors } from "@/lib/ds/tokens";
import "../motion-lab/_lab/lab-extras.css";

// Rota isolada: fonte, tokens e MotionConfig ficam restritos a /design-system.
export const metadata: Metadata = {
  title: "Design System · Smart Summit 2027",
  description: "Tokens, componentes, motion e superfícies da identidade comemorativa de 10 anos do Smart Summit.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: colors[0].hex };

export default function DesignSystemLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${lexendExa.variable} ss-root ss-surface-light min-h-dvh`}>
      <MotionBoot />
      {children}
    </div>;
}
