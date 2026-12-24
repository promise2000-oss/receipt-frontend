import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The API route uses Prisma and serverless Chromium in the Node.js runtime.
  serverExternalPackages: ["@prisma/client", "puppeteer", "puppeteer-core", "@sparticuz/chromium"],
  // When API_URL is configured, keep the browser-facing API same-origin while
  // forwarding requests to the separately deployed Express backend. Leaving
  // it unset preserves the local in-process route used during development.
  async rewrites() {
    const apiUrl = process.env.API_URL?.replace(/\/+$/, "");
    if (!apiUrl) return [];
    return [{ source: "/api/:path*", destination: `${apiUrl}/:path*` }];
  },
};

export default nextConfig;
