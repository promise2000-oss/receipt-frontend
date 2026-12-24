import express from "express";
import { createApp } from "./apps/api/src/app";

// Keep Express construction in the project entrypoint so Vercel's Express
// preset can detect the app. Mount the existing API without changing its /api
// routes, which the frontend rewrite forwards to this project.
const app = express();
app.use(createApp());

export default app;
