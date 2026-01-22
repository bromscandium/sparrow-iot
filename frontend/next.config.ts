import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/ws',
        destination: `${process.env.API_URL}/ws`,
      },
    ];
  },
};

export default nextConfig;
