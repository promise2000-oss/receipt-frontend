import express from "express";
// The API workspace is compiled to CommonJS by the root build. Loading that
// output avoids Node ESM's extensionless source import resolution at runtime.
import { createApp } from "./apps/api/dist/app.js";

const app = express();
app.use(createApp());

export default app;
