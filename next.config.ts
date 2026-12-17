// Next.js configuration supporting standalone Docker deployment and optional subpath staging (/test).
import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  ...(basePath ? { basePath } : {}),
  images: {
    // Serve local public/ SVG & WebP/JPG assets directly so subpath staging (/test) and standalone builds work cleanly.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
  },
};

export default nextConfig;
