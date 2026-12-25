# Gen.domains

Gen.domains is an AI-native domain intelligence SaaS. This first release implements the public site and interactive **demo** workspace, not production domain data or authentication.

## Stack
- Next.js App Router, TypeScript, React, Tailwind CSS
- Local browser storage for demo portfolio and watchlist

## Getting started
```bash
npm install
npm run dev
```
Visit http://localhost:3000.

## Quality checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Product areas
Public: `/`, `/products`, `/pricing`, `/login`, `/signup`.

Dashboard: `/dashboard`, `/dashboard/chat`, `/dashboard/hunter`, `/dashboard/valuation`, `/dashboard/trends`, `/dashboard/portfolio`, `/dashboard/watchlist`, `/dashboard/agents`, `/dashboard/billing`, `/dashboard/settings`.

## What is NOT connected
- Supabase auth and database
- AI APIs, domain availability, historical sales, and automated deletion feeds
- Stripe checkout or paid subscriptions
- Recurring agent schedules

The demo saves selected local preferences only in the browser. This is not a security or persistence boundary for production accounts.

## Next steps
1. Add Supabase auth + user-owned tables and RLS.
2. Add server-side AI endpoint with usage limits and audited domain tools.
3. License domain data feeds and distinguish source timestamps from estimates.
4. Add Stripe subscriptions and webhook-based entitlements.
5. Add automated jobs with queue, retries, observability and opt-in notifications.
