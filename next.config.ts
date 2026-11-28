import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow HMR when opening the dev server from the LAN network URL. */
  allowedDevOrigins: ["192.168.18.29"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
