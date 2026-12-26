import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@wagmi/connectors'],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: '/social-studio',
        destination: 'https://5208.uk/social-studio',
      },
      {
        source: '/social-studio/:path*',
        destination: 'https://5208.uk/social-studio/:path*',
      },
    ];
  },
};

export default nextConfig;
