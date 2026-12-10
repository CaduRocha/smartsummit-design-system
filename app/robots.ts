import type { MetadataRoute } from "next";

// Site interno: bloqueia todos os robôs em qualquer domínio.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
