import type { NextConfig } from "next";

// GitHub Pages serves the site from /bloomcreatives as static files.
// These settings apply only when GITHUB_PAGES=true, so the Cloudflare build is unchanged.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/bloomcreatives" : "";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: isPages
    ? { loader: "custom", loaderFile: "./src/lib/pages-image-loader.ts" }
    : { formats: ["image/avif", "image/webp"], remotePatterns: [] },
  ...(isPages ? { output: "export", basePath, trailingSlash: true } : {}),
  poweredByHeader: false,
  compress: true
};

export default nextConfig;
