import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Run Next's internal workers (e.g. the static paths worker used by
    // generateStaticParams) as threads instead of child processes. On Windows,
    // spawning those processes can fail with exit code 3221225794
    // (0xC0000142, STATUS_DLL_INIT_FAILED).
    workerThreads: true,
  },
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
