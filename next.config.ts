import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["cdn.shopify.com", "shopifycdn.net"],
  },
};

module.exports = nextConfig;
