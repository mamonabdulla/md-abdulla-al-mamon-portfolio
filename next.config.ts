import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* IMAGE OPTIMIZATION */
  images: {
    qualities: [75, 90],
  },

  /* EXPERIMENTAL CONFIGURATION */
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,

  partialPrefetching: true,

  /* TURBOPACK CONFIGURATION */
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