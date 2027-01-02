import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Express API is adapted to a same-origin Next.js route at
  // app/api/[...path]/route.ts. Keep Prisma and Chromium in the Node runtime.
  serverExternalPackages: ["@prisma/client", "puppeteer", "puppeteer-core", "@sparticuz/chromium"],
};

export default nextConfig;
