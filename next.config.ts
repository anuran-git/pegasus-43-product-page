import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static export for GitHub Pages, served from
// /<repo-name>. Normal builds (local, Vercel) are unchanged.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/pegasus-43-product-page" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(pages && {
    output: "export",
    basePath,
    images: { unoptimized: true },
  }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
