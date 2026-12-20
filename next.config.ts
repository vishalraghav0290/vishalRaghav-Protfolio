import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/Vishal-Raghav-Resume.pdf",
      headers: [{ key: "Content-Disposition", value: 'attachment; filename="Vishal-Raghav-Resume.pdf"' }],
    }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
