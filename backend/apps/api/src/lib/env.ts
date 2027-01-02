import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

/**
 * Locate the monorepo `.env` by walking up from the current working directory,
 * so the file is found whether we are run from the repo root, from apps/api,
 * or from a compiled dist/ folder.
 */
function loadEnvFile(): string | null {
  let dir = process.cwd();
  for (let i = 0; i < 8; i += 1) {
    const candidate = path.join(dir, ".env");
    if (fs.existsSync(candidate)) {
      dotenv.config({ path: candidate, override: false });
      return candidate;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  dotenv.config({ override: false });
  return null;
}

loadEnvFile();

/**
 * Accept both a standard DATABASE_URL and Vercel Marketplace connection
 * variables. Existing deployments may still have the old named Neon
 * connection, while the standalone API project can use DATABASE_URL directly.
 * Prisma reads DATABASE_URL from process.env, so set the alias before either
 * Prisma or app config is initialized.
 */
if (process.env.VERCEL && process.env.VERCEL !== "0") {
  const connectionPrefix =
    process.env.VERCEL_ENV === "production"
      ? "RECEIPT_FRONTEND_POSTGRES"
      : "RECEIPT_FRONTEND_PREVIEW";
  const vercelPostgresUrl =
    process.env.DATABASE_URL ??
    process.env.POSTGRES_PRISMA_URL ??
    process.env.POSTGRES_URL ??
    process.env[`${connectionPrefix}_POSTGRES_PRISMA_URL`] ??
    process.env[`${connectionPrefix}_DATABASE_URL`] ??
    process.env[`${connectionPrefix}_POSTGRES_URL`];

  if (!vercelPostgresUrl) {
    throw new Error(
      `Missing the ${connectionPrefix} Neon connection for VERCEL_ENV=${process.env.VERCEL_ENV ?? "unknown"}.`,
    );
  }

  process.env.DATABASE_URL = vercelPostgresUrl;
}

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === "") {
    throw new Error(
      `Missing required environment variable ${name}. Copy .env.example to .env and fill it in.`,
    );
  }
  return value;
}

function optional(name: string, fallback: string): string {
  const value = process.env[name];
  return value === undefined || value === "" ? fallback : value;
}

function int(name: string, fallback: number): number {
  const raw = process.env[name];
  const parsed = raw ? Number.parseInt(raw, 10) : NaN;
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * The public origin the hosting platform thinks we live on, if it tells us.
 *
 * Vercel supplies deployment hostnames at build and run time. Explicit
 * `PUBLIC_API_BASE_URL`, `SITE_URL`, and `API_ORIGIN` values still take
 * precedence when configured.
 *
 * With no platform URL the CORS allowlist is deliberately empty: the API is a
 * backend with no browser client of its own, so nothing should be trusted until
 * the deployment says who it is. Requests without an Origin header (curl,
 * server-to-server, PDF fetchers) are unaffected — see the check in app.ts.
 */
const vercelDeploymentUrl = optional("VERCEL_URL", "");
const vercelProductionUrl = optional("VERCEL_PROJECT_PRODUCTION_URL", "");
const siteUrl = optional("SITE_URL", "");
const deploymentOrigin = vercelDeploymentUrl
  ? vercelDeploymentUrl.startsWith("http") ? vercelDeploymentUrl : `https://${vercelDeploymentUrl}`
  : "";
const productionOrigin = vercelProductionUrl
  ? vercelProductionUrl.startsWith("http") ? vercelProductionUrl : `https://${vercelProductionUrl}`
  : "";
const platformUrl = deploymentOrigin || productionOrigin;

const NODE_ENV = optional("NODE_ENV", "development");
const JWT_SECRET = required(
  "JWT_SECRET",
  NODE_ENV === "test" ? "test-secret-should-not-be-used-in-production" : undefined,
);

if (JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters long.");
}

export const env = {
  nodeEnv: NODE_ENV,
  isProd: NODE_ENV === "production",
  isTest: NODE_ENV === "test",

  /**
   * The API is the only listener, so it has to answer on whatever port the
   * platform assigns. Vercel invokes this as a request handler; `PORT` is
   * used only by the local Express development server.
   */
  port: int("API_PORT", int("PORT", 4000)),
  origins: optional(
    "API_ORIGIN",
    [siteUrl, deploymentOrigin, productionOrigin].filter(Boolean).join(","),
  )
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),

  jwtSecret: JWT_SECRET,
  jwtTtlSeconds: int("JWT_TTL_SECONDS", 60 * 60 * 24 * 7),
  shareTtlSeconds: int("SHARE_TTL_SECONDS", 60 * 60 * 24 * 7),

  databaseUrl: required(
    "DATABASE_URL",
    process.env.POSTGRES_PRISMA_URL ?? process.env.POSTGRES_URL,
  ),

  storageDriver: optional(
    "STORAGE_DRIVER",
    process.env.VERCEL ? "blob" : "local",
  ) as "local" | "s3" | "blob",
  storageDir: optional("STORAGE_DIR", ""),

  s3: {
    endpoint: optional("S3_ENDPOINT", ""),
    region: optional("S3_REGION", "us-east-1"),
    bucket: optional("S3_BUCKET", ""),
    accessKeyId: optional("S3_ACCESS_KEY_ID", ""),
    secretAccessKey: optional("S3_SECRET_ACCESS_KEY", ""),
    forcePathStyle: optional("S3_FORCE_PATH_STYLE", "true") === "true",
  },

  mailDriver: optional("MAIL_DRIVER", "console") as "console" | "smtp",
  appUrl: optional("APP_URL", "https://receipt-frontend-pi.vercel.app").replace(/\\/+$/, ""),
  mailFrom: optional("MAIL_FROM", "Eleosstyles Receipts <receipts@example.com>"),
  smtp: {
    host: optional("SMTP_HOST", ""),
    port: int("SMTP_PORT", 587),
    secure: optional("SMTP_SECURE", "false") === "true",
    user: optional("SMTP_USER", ""),
    pass: optional("SMTP_PASS", ""),
  },

  puppeteerExecutablePath: optional("PUPPETEER_EXECUTABLE_PATH", ""),

  /** Base URL the browser uses to reach this API (for share links). */
  publicBaseUrl: optional("PUBLIC_API_BASE_URL", siteUrl || platformUrl),

  /** Swagger UI at `/api/docs`. Set DOCS_ENABLED=false to take it down. */
  docsEnabled: optional("DOCS_ENABLED", "true") !== "false",
} as const;

export type Env = typeof env;
