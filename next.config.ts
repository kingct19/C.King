import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["tiktok-live-connector"],
  images: {
    // Sharp runs inside `next dev`. A cold optimization takes several seconds
    // and blocks every other page until it finishes. Production still optimizes.
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
