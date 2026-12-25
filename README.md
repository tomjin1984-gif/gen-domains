# Gen.domains V1.0

Independent AI domain naming and research workspace. Simplified Chinese interface, responsive dark design, vanilla JavaScript frontend, dependency-free Cloudflare Worker backend, dedicated D1 storage, and Sites-managed ChatGPT authentication. This project does not use or modify Hi.domains infrastructure.

## Features

- AI generation from a business description, five suffixes, four naming styles.
- Batch structural analysis of up to 100 domains; optional AI research for up to 10.
- Transparent scores and brand-risk heuristics; no fabricated availability or dollar valuations.
- Private favorites, editable notes, CSV exports, last 50 research records, usage dashboard.
- Server-enforced authentication, record ownership, origin checks, input limits, and atomic daily quota.
- OpenAI output validation; model output cannot override trusted scores or registration status.

## Run

Node.js 24 recommended. No dependency installation required.

```sh
npm test
npm run build
npm run dev
```

The loopback-only development server runs at `http://127.0.0.1:4173` with a fixed development identity and local SQLite database under ignored `.local/`. It is not a production authentication server. To exercise live AI locally, provide an authorized `OPENAI_API_KEY` in the process environment; `.env.example` documents variable names. No secrets belong in Git.

## Production

The registered Sites project is `appgprj_6b2ddadbd5a4819195945a30e7b57118`. Preserve this identity. `.openai/hosting.json` declares its isolated D1 `DB` binding. The build embeds the three public assets into `dist/server/index.js`, copies the hosting manifest, and includes ordered SQL migrations under `dist/drizzle/`.

Use the Sites source synchronization and archive publishing workflow. The platform applies migrations and injects authenticated visitor headers. Never expose this Worker directly behind a proxy that accepts forged identity headers. All user-owned queries include `user_id`. Configure `OPENAI_API_KEY` as a secret and optionally `OPENAI_MODEL` (default `gpt-4.1-mini`). Platform login and logout routes are delegated to Sites.

## Validation and delivery status

- Eleven automated tests pass against real in-memory SQLite, including cross-user isolation, quota, input rejection, and mocked AI response validation.
- Build and JavaScript syntax checks pass.
- Live AI calls have not been verified: no API key has been provisioned in this session.
- Hosted database migration, hosted login, and browser end-to-end tests remain unverified. Local preview was blocked by the environment's prohibition on listening on loopback ports (EPERM).
- Site registration succeeded, but source push failed because the execution environment cannot resolve `git.chatgpt-team.site`. No production deployment has succeeded. A registered expected URL is not a live website.

No new paid subscriptions were started.

## Research boundaries

The 0–100 score uses four fixed structural dimensions: brand shape, brevity, predefined AI/technology word matches, and suffix preference. It does not predict liquidity or returns. Known-brand matching is limited and is not trademark clearance. Registration status always remains unqueried. AI explanations require independent verification. The app does not scrape ExpiredDomains.net or claim to hold market-sales data.
