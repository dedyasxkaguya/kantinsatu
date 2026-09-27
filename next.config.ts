import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins : ['192.168.18.17','192.168.18.11','10.4.1.214','192.168.1.114'],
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
