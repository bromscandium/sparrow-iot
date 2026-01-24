import type { NextConfig } from "next";

// Server-side uses API_URL (Docker: backend:8000), fallback to NEXT_PUBLIC_API_URL
const apiUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${apiUrl}/:path*`,
      },
      {
        source: '/ws',
        destination: `${apiUrl}/ws`,
      },
    ];
  },
};

export default nextConfig;

