import express from "express";
// The API workspace is compiled to CommonJS by the root build. Loading that
// output avoids Node ESM's extensionless source import resolution at runtime.
import apiModule from "./apps/api/dist/app.js";

const createApp = (apiModule as { createApp: () => ReturnType<typeof express> }).createApp;

const app = express();
app.use(createApp());

export default app;
