declare module "serverless-http" {
  type ServerlessResult = {
    statusCode?: number;
    headers?: Record<string, string>;
    body?: string;
    isBase64Encoded?: boolean;
    cookies?: string[];
  };
  type ServerlessHandler = (event: unknown, context: unknown) => Promise<ServerlessResult>;
  function serverlessHttp(app: unknown, options?: unknown): ServerlessHandler;
  export default serverlessHttp;
}
