/** @type {import('next').NextConfig} */
const serverUrl = (process.env.NEXT_PUBLIC_API_URL || 'https://bechedaw-server-xi.vercel.app').replace(/\/+$/, '');

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }]
  },
  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: `${serverUrl}/api/auth/:path*`
      },
      {
        source: '/api/:path*',
        destination: `${serverUrl}/api/:path*`
      }
    ];
  }
};

export default nextConfig;