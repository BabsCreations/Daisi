import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [{ source: '/landing', destination: '/landing/index.html' }],
    };
  },
};
export default nextConfig;
