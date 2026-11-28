import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second build (e.g. a local production test) use its own folder so it doesn't clash with `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Admins can paste image URLs from any https site.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  serverExternalPackages: ["mongoose"],
};

export default nextConfig;
