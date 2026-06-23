import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const monorepoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const nextConfig: NextConfig = {
  transpilePackages: [
    "@agencia/m2z-control",
    "@agencia/m2z-dashboard",
    "@agencia/m2z-runtime",
  ],
  async rewrites() {
    const apiOrigin =
      process.env.M2Z_API_ORIGIN ??
      process.env.API_ORIGIN ??
      "http://localhost:5000";
    const origin = apiOrigin.replace(/\/$/, "");
    return {
      // Rotas Next em app/api/content/* têm prioridade (filesystem)
      fallback: [
        {
          source: "/api/:path*",
          destination: `${origin}/api/:path*`,
        },
        {
          source: "/uploads/:path*",
          destination: `${origin}/uploads/:path*`,
        },
      ],
    };
  },
  ...(process.env.NODE_ENV === "production"
    ? { outputFileTracingRoot: monorepoRoot }
    : {}),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "placehold.co" },
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
      { protocol: "http", hostname: "localhost", pathname: "/uploads/**" },
      { protocol: "https", hostname: "catalisti.com.br" },
      ...(process.env.NEXT_PUBLIC_UPLOAD_HOST
        ? [
            {
              protocol: "https" as const,
              hostname: process.env.NEXT_PUBLIC_UPLOAD_HOST,
              pathname: "/uploads/**",
            },
          ]
        : []),
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  reactCompiler: true,
};

export default nextConfig;
