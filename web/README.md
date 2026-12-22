# Bylda Studio website

Run `npm run build` from the repository root. It builds the Vite website,
renders the marketing routes and articles into HTML, and assembles the static
deployment alongside the existing Vercel waitlist endpoint. Run
`cd web && node scripts/verify.mjs` to check the rendered routes and links.

The charts and coaching example use fictional team data from
`src/sample-workspace.ts`. The marketing build contains only website pages and
their assets.

Vercel review builds are noindex and the request-access form simulates
submission. Vercel production builds keep the existing Turnstile-backed
`/api/waitlist` integration and are indexable.
