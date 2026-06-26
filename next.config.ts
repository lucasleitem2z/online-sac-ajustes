import type { NextConfig } from "next";
import path from "path";

const cdnEnabled = Boolean(process.env.NEXT_PUBLIC_M2Z_CDN_BASE?.trim());

const nextConfig: NextConfig = {
  // Evita Turbopack observar o monorepo inteiro (reduz inotify / ENOSPC em dev).
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  transpilePackages: cdnEnabled
    ? ["@agencia/m2z-runtime"]
    : [
        "@agencia/m2z-control",
        "@agencia/m2z-dashboard",
        "@agencia/m2z-runtime",
      ],
  async rewrites() {
    // Na Vercel a API roda in-process (pages/api/[[...slug]]). Em dev, proxy para Express.
    if (process.env.VERCEL) {
      return { fallback: [] };
    }
    const apiOrigin =
      process.env.M2Z_API_ORIGIN ??
      process.env.API_ORIGIN ??
      "http://localhost:5000";
    const origin = apiOrigin.replace(/\/$/, "");
    return {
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
