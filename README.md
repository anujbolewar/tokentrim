# TokenTrim

TokenTrim helps engineers with growing LLM bills compare per-request costs, model choices and traffic discounts. Try a support workload, inspect the math, and share a public estimate without an account.

**Pre-release** · Live URL pending. Provider rates and availability require verification. See [release checklist](RELEASE.md).

## Quick start
Use Node 22. Run `npm install` then `npm run dev`. Visit http://localhost:3000. Manual estimates run without credentials. Run `npm run lint`, `npm run typecheck` and `npm test`. The type check currently covers the calculation and validation module.

## Services and deployment
1. Create a Supabase database and run schema.sql once in its SQL editor. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY server-side.
2. Set OPENAI_API_KEY for intake, RESEND_API_KEY and a verified MAIL_FROM for email, and optionally BOOKING_URL for qualified calls. Set APP_URL to the HTTPS production origin. For local integration copy .env.example into .env and use `node --env-file=.env dev.js`. Never commit keys.
3. Import this repo into Vercel, framework Other, static output public, no build command. Set those same environment variables and deploy. Check /, /r/<generated-id> and the link preview in an anonymous browser. Keep production deployment protection off for the public app.

## Walkthrough
Run `npx playwright install chromium` then `npm run demo` with the app running. Review and commit the generated [home](media/home.png), [workload](media/workloads.png), [report](media/report.png) and [demo video](media/demo.webm). These links require capture before submission.

## Decisions
1. Keep estimates in the browser so editing a volume never sends customer usage to an API.
2. Use vanilla ES modules and JSDoc with TypeScript checking in the core to share identical logic across Node and browser without bundling.
3. Only use the LLM for extraction. Manual edits remain available during outages.
4. Store public inputs separately from contact details to minimize accidental disclosure. Recompute on read, so a link can change with pricing.
5. Treat routing and replacement as competing plans so a migrated request cannot receive both savings.

## Scope
See [model judgments](MODEL_TIERS.md), [prices](PRICING_SOURCES.md), [tests](TESTS.md) and [system design](ARCHITECTURE.md).
