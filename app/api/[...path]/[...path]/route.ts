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
      ...(body ? { body: body.toString("base64"), isBase64Encoded: true } : {}),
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
