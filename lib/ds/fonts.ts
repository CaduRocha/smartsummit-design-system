import localFont from "next/font/local";

/** Lexend Exa — única família institucional. Somente Light (300) e SemiBold (600). */
export const lexendExa = localFont({
  src: [
    { path: "../../app/fonts/lexend-exa-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../app/fonts/lexend-exa-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-lexend-exa",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});
