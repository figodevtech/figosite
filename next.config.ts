import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  outputFileTracingRoot: path.resolve(__dirname),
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
          source: "/",
          has: [{ type: "host", value: "concessionaria.figosoftwares.com.br" }],
          destination: "/solucoes/concessionaria",
        },
        {
          source: "/",
          has: [{ type: "host", value: "concessionaria.localhost" }],
          destination: "/solucoes/concessionaria",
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
