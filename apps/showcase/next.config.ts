import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['@nack/theme-next-pelagic'],
};

export default nextConfig;
