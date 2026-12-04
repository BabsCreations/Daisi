import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{ source: '/landing', destination: '/Aireceptionist', permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: '/Aireceptionist', destination: '/Aireceptionist/index.html' }],
    };
  },
};
export default nextConfig;
