# System design
```text
Browser form -> localStorage -> validated engine -> report
    | text -> Worker /api/service -> D1 quota -> OpenAI JSON
    |        <- schema checks <- response
    | -> editable guesses -> explicit Calculate
    | share -> validate -> reports table -> /r/UUID -> HTML and PNG
    | lead -> validate -> reports + private leads -> Resend
```

Native controls and ES modules keep the initial page independent of a hydration framework. The deterministic module has no network access. One serverless function owns database privileges. D1 provides atomic counters across cold starts. Only the Worker holds the database binding. The alternate Vercel deployment uses Supabase with RLS. Public reads use UUIDs and select only validated lines. A link is public to anyone who has it. Descriptions go to OpenAI only on request. The app stores neither the raw prompt nor the provider response in application storage.

## Cost and latency
Only POST JSON is accepted for mutations. Limit bodies to 6,000 characters, intake to 1,400 UTF-8 bytes, leads to four per IP per UTC day, shares to 30 and intake to eight. Hash the trusted proxy IP with the day. Counters reset by UTC date. Database failure blocks AI. A single atomic reservation precedes each provider call, with 100 global reservations per day and no retries or refunds. At the provisional GPT-4.1 mini rates, even 4,000 input tokens and 1,200 output tokens cost $0.00352 per call or $0.352/day. This assumes a dedicated key, current rates and all traffic using one database. Verify pricing before enabling. Provider timeout is eight seconds. The manual calculator remains usable at the cap. Failed email leaves a link.

## At 10,000 reports/day
Cache cards by immutable report ID and pricing version. Store versioned rate snapshots for reproducibility. Queue email via an outbox with retry and idempotency. Purge expired counters nightly and add consent-based lead retention and deletion. Monitor provider latency and requests denied by the budget. Keep manual input open when the intake allocation runs out.


## Deployment differences
The production Worker stores UUIDs, workloads and private contacts in separate D1 tables. It generates card PNGs with a small bitmap font and browser-compatible compression streams. The Vercel adapter uses Postgres and @vercel/og instead. When Postgres is absent, that adapter can encode validated public fields directly into a report URL. Lead and AI writes require storage. Local development serves this adapter. Production integration tests exercise the Worker with an in-memory SQLite stand-in.

The anonymous report is discoverable by its URL. Anyone with that URL can read model names, task choices, percentages and volumes. It excludes raw intake text and contact fields. Reports are recomputed using the deployed catalog and do not expire automatically. Lead intent is recorded, but follow-up scheduling and price alerts need an operator.
