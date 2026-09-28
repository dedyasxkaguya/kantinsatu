import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins : ['10.4.1.244'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;
