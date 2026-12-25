import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local images in public/images/ are optimized automatically by Next.js.
    // Set unoptimized: true only if exporting as a purely static site.
    unoptimized: false,
  },
};

export default nextConfig;
