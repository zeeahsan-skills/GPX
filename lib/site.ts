// Site URL + indexing are env-driven so preview never becomes production canonical.
// Production launch: set NEXT_PUBLIC_SITE_URL=https://real-domain and NEXT_PUBLIC_NOINDEX=false
// (or deploy with VERCEL_ENV=production). Any non-production Vercel env is noindex by default.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
export const NOINDEX =
  process.env.NEXT_PUBLIC_NOINDEX === "true" ||
  (process.env.NEXT_PUBLIC_NOINDEX !== "false" && process.env.VERCEL_ENV !== "production");
