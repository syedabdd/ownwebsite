import type { NextConfig } from "next";

// Vercel serves the site from the domain root, so no basePath there.
// The GitHub Pages workflow sets GITHUB_PAGES=true: Pages serves the site
// from /<repo-name>/ and needs a static export in ./out.
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/ownwebsite" : "";

const nextConfig: NextConfig = {
  ...(isGitHubPages ? { output: "export" as const } : {}),

  basePath,
  assetPrefix: basePath || undefined,

  images: {
    unoptimized: true,
  },

  trailingSlash: true,

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
