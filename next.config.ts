import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 gera build estático com caminhos relativos (preview hospedado).
const isExport = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isExport
    ? { output: "export", assetPrefix: ".", images: { unoptimized: true }, trailingSlash: false }
    : {}),
};

export default nextConfig;
