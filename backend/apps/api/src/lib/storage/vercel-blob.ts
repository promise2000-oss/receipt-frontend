import { del, get, put } from "@vercel/blob";
import { Readable } from "node:stream";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";
import { signFileToken } from "../tokens";
import type { Storage, StoredObject } from "./types";

export class VercelBlobStorage implements Storage {
  readonly driver = "blob" as const;

  async put(key: string, data: Buffer | Readable, contentType: string): Promise<StoredObject> {
    const body = Buffer.isBuffer(data) ? data : await streamToBuffer(data);
    const blob = await put(key, body, {
      access: "private",
      contentType,
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return { key: blob.pathname, contentType, size: body.length };
  }

  async get(key: string) {
    const result = await get(key, { access: "private" });
    if (result?.statusCode !== 200) return null;
    return {
      stream: Readable.fromWeb(result.stream as unknown as NodeReadableStream<Uint8Array>),
      contentType: result.blob.contentType,
    };
  }

  async getBuffer(key: string): Promise<Buffer | null> {
    const object = await this.get(key);
    return object ? streamToBuffer(object.stream) : null;
  }

  async url(key: string, ttlSeconds = 3600): Promise<string> {
    return `/api/files/${signFileToken(key, ttlSeconds)}`;
  }

  async remove(key: string): Promise<void> {
    await del(key);
  }
}

async function streamToBuffer(stream: Readable): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}
