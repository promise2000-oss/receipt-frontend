# VisionaryGene Receipt API

This folder is the root of the standalone Vercel backend project. It deploys
the existing Express API and shared package as a Node.js Function. Its routes
keep the `/api` prefix, so the frontend project can set `API_URL` to this
project's production origin followed by `/api`.

## Vercel project settings

- Git repository: `promise2000-oss/receipt-frontend`
- Root Directory: `backend`
- Install command: default (`npm install`)
- Build command: default (`npm run build`)
- Production branch: `main`

## Environment variables

Set these in the backend project's Production environment before relying on
the API:

- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: random string with at least 32 characters
- `API_ORIGIN`: frontend production origin, for example
  `https://receipt-frontend-pi.vercel.app`
- `BLOB_READ_WRITE_TOKEN`: Vercel Blob token (or connect a Blob store to inject
  it)
- `STORAGE_DRIVER`: `blob`

`PUBLIC_API_BASE_URL` is optional; Vercel's production URL is used when it is
not set. `MAIL_DRIVER` defaults to `console`. See `.env.example` for a template.

After the backend has a production URL, set the frontend project's `API_URL`
to `https://<backend-production-domain>/api` and redeploy the frontend. The
frontend keeps using same-origin `/api/*` requests; Next.js forwards them to
this backend, including the session cookie.

Vercel's API function limit is 4.5 MB per request/response. The current upload routes enforce a 3 MB file limit, which fits within that platform limit.
