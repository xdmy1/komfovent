import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  async redirects() {
    return [
      { source: "/:lang(ro|ru)/verso-standard", destination: "/:lang/domekt", permanent: true },
      { source: "/:lang(ro|ru)/verso-standard/:slug*", destination: "/:lang/domekt", permanent: true },
    ];
  },
};

export default nextConfig;
