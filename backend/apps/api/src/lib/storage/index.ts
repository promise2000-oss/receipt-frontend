import { env } from "../env";
import type { Storage } from "./types";
import { LocalDiskStorage } from "./local";
import { S3Storage } from "./s3";
import { VercelBlobStorage } from "./vercel-blob";

export * from "./types";

let instance: Storage | null = null;

export function getStorage(): Storage {
  if (instance) return instance;
  instance =
    env.storageDriver === "s3"
      ? new S3Storage()
      : env.storageDriver === "blob"
        ? new VercelBlobStorage()
        : new LocalDiskStorage(env.storageDir);
  return instance;
}
