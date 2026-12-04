import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: '/products', destination: '/#products', permanent: true },
      { source: '/products/:slug*', destination: '/#products', permanent: true },
      { source: '/printers', destination: '/#printers', permanent: true },
      { source: '/spare-parts', destination: '/#spare-parts', permanent: true },
      { source: '/consumables', destination: '/#consumables', permanent: true },
      { source: '/services', destination: '/#services', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/enquiry', destination: '/#products', permanent: true },
      { source: '/compatibility', destination: '/#products', permanent: true },
      { source: '/cart', destination: '/', permanent: true },
      { source: '/checkout', destination: '/', permanent: true },
      { source: '/order-confirmation', destination: '/', permanent: true },
      { source: '/tracking', destination: '/', permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
