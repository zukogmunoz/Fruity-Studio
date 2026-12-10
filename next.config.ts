import type { NextConfig } from "next";

// GitHub Pages sirve el sitio bajo /<repo>; en local se mantiene la raíz.
const isGithubPages = process.env.GITHUB_ACTIONS === 'true'

const nextConfig: NextConfig = {
  // Static export para GitHub Pages (sin servidor): genera la carpeta `out/`.
  output: 'export',
  trailingSlash: true,
  basePath: isGithubPages ? '/Fruity-Studio' : undefined,
  experimental: {
    agentFeedback: true,
  },
  // Cache Components activa PPR, incompatible con `output: 'export'`
  // (sin usos de `use cache` en el código, el export no lo necesita).
  cacheComponents: false,
  images: {
    // El Image Optimization por defecto necesita servidor; en el export
    // estático las imágenes se sirven tal cual (remotas, sin optimizar).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.yourimageshare.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.postimg.cc",
        port: "",
        pathname: "/**",
      }
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
