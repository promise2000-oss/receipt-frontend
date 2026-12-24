import { Buffer } from "node:buffer";
import serverlessHttp from "serverless-http";
import { createApp } from "../../../backend/apps/api/src/app";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const expressHandler = serverlessHttp(createApp(), {
  binary: ["application/pdf", "image/png", "image/jpeg", "image/webp"],
});

async function handle(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? Buffer.from(await request.arrayBuffer()) : undefined;
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";

  // Pass JSON as an object through the API Gateway event. This keeps the
  // payload intact when serverless-http reconstructs the Express request;
  // binary uploads retain their base64 representation.
  let eventBody: string | Record<string, unknown> | unknown[] | undefined;
  let isBase64Encoded = false;
  if (body) {
    if (contentType.includes("application/json")) {
      const rawBody = body.toString("utf8");
      try {
        eventBody = JSON.parse(rawBody) as Record<string, unknown> | unknown[];
      } catch {
        eventBody = rawBody;
      }
    } else {
      eventBody = body.toString("base64");
      isBase64Encoded = true;
    }
  }

  if (url.pathname === "/api/auth/signup") {
    const shape = eventBody && typeof eventBody === "object"
      ? eventBody as Record<string, unknown>
      : {};
    console.info("[signup request shape]", {
      contentType,
      bodyBytes: body?.byteLength ?? 0,
      hasBusiness: Object.hasOwn(shape, "business"),
      hasUser: Object.hasOwn(shape, "user"),
    });
  }

  const result = await expressHandler(
    {
      version: "2.0",
      routeKey: "$default",
      rawPath: url.pathname,
      rawQueryString: url.search.slice(1),
      headers: Object.fromEntries(request.headers.entries()),
      requestContext: {
        http: {
          method: request.method,
          path: url.pathname,
          protocol: "HTTP/1.1",
          sourceIp: "127.0.0.1",
          userAgent: request.headers.get("user-agent") ?? "",
        },
      },
      ...(eventBody !== undefined ? { body: eventBody, isBase64Encoded } : {}),
    } as never,
    {} as never,
  );

  const headers = new Headers(result.headers as HeadersInit);
  for (const cookie of (result as unknown as { cookies?: string[] }).cookies ?? []) {
    headers.append("set-cookie", cookie);
  }

  const responseBody = result.body
    ? result.isBase64Encoded
      ? Buffer.from(result.body, "base64")
      : result.body
    : null;

  return new Response(responseBody, {
    status: result.statusCode ?? 200,
    headers,
  });
}

export {
  handle as GET,
  handle as POST,
  handle as PATCH,
  handle as PUT,
  handle as DELETE,
  handle as OPTIONS,
};
