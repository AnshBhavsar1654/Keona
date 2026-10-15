import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // All photography is local (/public/images), so no remote patterns.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
