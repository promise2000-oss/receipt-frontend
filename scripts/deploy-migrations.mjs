import { spawnSync } from "node:child_process";

const onVercel = process.env.VERCEL && process.env.VERCEL !== "0";
if (!onVercel) {
  process.exit(0);
}

const prefix =
  process.env.VERCEL_ENV === "production"
    ? "RECEIPT_FRONTEND_POSTGRES"
    : "RECEIPT_FRONTEND_PREVIEW";
const databaseUrl =
  process.env[`${prefix}_POSTGRES_PRISMA_URL`] ??
  process.env[`${prefix}_DATABASE_URL`] ??
  process.env[`${prefix}_POSTGRES_URL`];

if (!databaseUrl) {
  throw new Error(
    `Cannot migrate: missing the ${prefix} Neon connection for VERCEL_ENV=${process.env.VERCEL_ENV ?? "unknown"}.`,
  );
}

const result = spawnSync(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["run", "db:deploy", "--workspace", "@eleos/api"],
  {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: databaseUrl },
  },
);

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
