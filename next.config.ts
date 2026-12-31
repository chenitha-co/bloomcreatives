import type { NextConfig } from "next";

// GitHub Pages serves the site from /bloomcreatives as static files.
// Static export applies only on GitHub Pages and Cloudflare Pages, so the Workers build is unchanged.
// Cloudflare Pages sets CF_PAGES=1; it serves the same static export from the domain root.
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const isPages = isGitHubPages || process.env.CF_PAGES === "1";
const basePath = isGitHubPages ? "/bloomcreatives" : "";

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
