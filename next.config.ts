import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'placehold.co', port: '', pathname: '/**'},
      {protocol: 'https', hostname: 'images.unsplash.com', port: '', pathname: '/**'},
      {protocol: 'https', hostname: 'picsum.photos', port: '', pathname: '/**'},
      {protocol: 'https', hostname: 'firebasestorage.googleapis.com', port: '', pathname: '/**'},
    ],
  },
  async rewrites() {
    return [
      {
        source: '/__/auth/:path*',
        destination: 'https://studio-9893300227-892de.firebaseapp.com/__/auth/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups'},
          {key: 'Cross-Origin-Embedder-Policy', value: 'unsafe-none'},
        ],
      },
    ];
  },
};

export default nextConfig;