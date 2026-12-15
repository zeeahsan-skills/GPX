# GPX Website — Phase 1

Next.js + TypeScript + Tailwind GPX tools: viewer (`/`), editor, KML viewer, GPX-to-KML, GPX-to-CSV, and two guides. Files are processed in the browser; nothing is uploaded to a server.

## Run locally
```bash
npm install
npm run dev
```

## Vercel preview
Import this repo in Vercel, keep framework preset **Next.js**, and set environment variable `NEXT_PUBLIC_NOINDEX=true` (Preview) so the preview is not indexed. Do not connect a production domain until review is complete.
