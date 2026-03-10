import type { NextConfig } from "next";

const adminPanelUrl = process.env.NEXT_PUBLIC_ADMIN_PANEL_URL || "https://frontend-puce-three-76.vercel.app";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/login", destination: `${adminPanelUrl}/login`, permanent: false },
      { source: "/login/", destination: `${adminPanelUrl}/login`, permanent: false },
    ];
  },
  images: {
    unoptimized: false,
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  experimental: {
    optimizePackageImports: ['@headlessui/react']
  },
};

export default nextConfig;
