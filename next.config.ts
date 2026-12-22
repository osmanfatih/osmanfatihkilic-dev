import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All writing is listed on the homepage; keep old /blog links working.
  async redirects() {
    return [{ source: "/blog", destination: "/", permanent: false }];
  },
};

export default nextConfig;
