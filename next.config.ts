import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "atlas.figosoftwares.com.br" }],
          destination: "/solucoes/atlas",
        },
        {
          source: "/",
          has: [{ type: "host", value: "atlas.localhost" }],
          destination: "/solucoes/atlas",
        },
        {
          source: "/robots.txt",
          has: [{ type: "host", value: "atlas.figosoftwares.com.br" }],
          destination: "/solucoes/atlas/robots.txt",
        },
        {
          source: "/sitemap.xml",
          has: [{ type: "host", value: "atlas.figosoftwares.com.br" }],
          destination: "/solucoes/atlas/sitemap.xml",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
