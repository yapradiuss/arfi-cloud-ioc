import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Only proxy to backend when a non-local API URL is set (Vercel: set NEXT_PUBLIC_API_URL to your backend)
  async rewrites() {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "";
    const isLocal =
      !backendUrl ||
      backendUrl.includes("localhost") ||
      backendUrl.includes("127.0.0.1");
    if (isLocal) return [];
    return [
      {
        source: "/api/human-counting/:path*",
        destination: `${backendUrl}/api/human-counting/:path*`,
      },
      {
        source: "/api/vehicle-counting/:path*",
        destination: `${backendUrl}/api/vehicle-counting/:path*`,
      },
    ];
  },

  // Webpack: only used when running with --webpack (e.g. dev). Vercel uses Turbopack by default in Next 16.
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          "**/dist/**",
          "**/build/**",
        ],
      };
    }
    return config;
  },

  // Next.js 16: Turbopack is default; set root to this project to avoid lockfile warning
  turbopack: { root: __dirname },
};

export default nextConfig;
