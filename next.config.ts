import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One static page: export to `out/` and serve it from Cloudflare Pages.
  output: "export",
  images: { unoptimized: true },
  transpilePackages: ["three"],
};

export default nextConfig;
