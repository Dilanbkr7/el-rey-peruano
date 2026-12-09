import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Las páginas públicas leen los precios en cada visita (Supabase), así que
  // usamos el modelo clásico de renderizado dinámico en lugar de Cache Components.
  cacheComponents: false,
  // Las imágenes ya vienen optimizadas (AVIF/WebP) desde scripts/optimize-images.mjs
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:dir(images|fonts)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;

// Permite usar los bindings de Cloudflare en `next dev`.
initOpenNextCloudflareForDev();
