import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@wagmi/connectors'],
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: '/social-studio',
        destination: 'http://2.31.201.97:8027/',
      },
      {
        source: '/social-studio/:path*',
        destination: 'http://2.31.201.97:8027/:path*',
      },
    ];
  },
};

export default nextConfig;
