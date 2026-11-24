import type { NextConfig } from "next";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://cxqrpalmecbvbotcwwsv.supabase.co/functions/v1/api").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Browser calls go through our own domain so the student cookie is first-party
  // (Safari, Firefox, Brave and incognito Chrome block cookies set by supabase.co).
  async rewrites() {
    return [{ source: "/api/backend/:path*", destination: `${API_URL}/:path*` }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
