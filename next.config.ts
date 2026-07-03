import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Transpile Three.js and related packages for SSR compatibility
  transpilePackages: ["three"],

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Compiler options for performance
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Fix Turbopack root detection with multiple lockfiles
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
