import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  outputFileTracingIncludes: {
    "/*": ["node_modules/drizzle-kit/**/*"]
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
