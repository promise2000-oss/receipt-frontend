import { createApp } from "./apps/api/src/app";

// Vercel detects the exported Express app and serves it as a Node.js Function.
// Routes retain their /api prefix, matching the frontend's API_URL rewrite.
export default createApp();
