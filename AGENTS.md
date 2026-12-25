# Gen.domains

Keep the project independent of Hi.domains. Use Node.js 24; no runtime dependencies are required. Run `node --test tests/*.test.mjs` and `node scripts/build.mjs` after backend changes. Keep migrations immutable after deployment. Add schema changes as ordered SQL files under `drizzle/`. User-owned SQL must always scope by authenticated user ID. Treat model responses as untrusted. Never commit credentials or report an expected Site URL as deployed. Preserve the registered Site project ID in `.openai/hosting.json`.
