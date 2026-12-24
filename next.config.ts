import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The API route uses Prisma and serverless Chromium in the Node.js runtime.
  serverExternalPackages: ["@prisma/client", "puppeteer", "puppeteer-core", "@sparticuz/chromium"],
};

export default nextConfig;
