import type { Metadata } from "next";
import "./globals.css";

// Layout raiz do projeto standalone. No repositório oficial, este arquivo NÃO é
// substituído: a rota /design-system traz o próprio layout (app/design-system/layout.tsx).
export const metadata: Metadata = { title: "Smart Summit 2027" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
