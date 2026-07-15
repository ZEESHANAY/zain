import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        // Contextual, keyword-matched placeholder photography (§12/§22).
        // Locked seeds keep each slot deterministic. Swap for real client
        // photography — see PLACEHOLDERS.md.
        protocol: "https",
        hostname: "loremflickr.com",
      },
    ],
  },
};

export default nextConfig;
