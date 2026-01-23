import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
      },
      {
        source: '/ws',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/ws`,
      },
    ];
  },
};

export default nextConfig;

