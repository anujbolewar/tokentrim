# Automated checks
Run `npm install` then `npm test`. The first 13 cases reside in test/core.test.js. The provider grid covers 18 × 3 × 6 scenarios.

1. list cost uses both token rates
2. annual savings are twelve months
3. fully batched requests do not also cache
4. prefix below threshold gets no discount
5. misses pay Anthropic write premium
6. frontier blocks easy route
7. no double counting across provider and quality grid
8. public data rejects private fields
9. inference flags survive review
10. unknown model rejected
11. inferred field names restricted
12. percentages bounded
13. numeric strings rejected

Run `npm run demo` with a local server and Playwright Chromium for a browser smoke test. Manually verify timeout, email delivery, quotas and card rendering against staging.


## Worker checks
The same npm test command builds the Worker and executes test/worker.test.js against in-memory SQLite.

14. A high-savings request records call intent, keeps contact fields private and generates an image when mail is unavailable.
15. The fifth lead from one IP in one day receives HTTP 429.
16. Missing OpenAI credentials leave manual calculation available.

## Live QA · 2026-12-22
Run `APP_URL=https://tokentrim-anuj.adityabolewar.chatgpt.site node smoke.mjs` after installing Chromium with Playwright. This creates a sample public report. At 390 pixels wide the signed-out browser persisted edits across reload, rendered the report without horizontal overflow and opened a privacy-stripped URL with a PNG card.

Mobile Lighthouse on the deployed home page scored 100 performance, 100 accessibility and 100 best practices after adding a favicon. Chromium ignored certificate errors for the Cloud environment’s intercepting proxy during this run. Curl independently verified the proxy certificate. Recheck on a normal network before submission. These scores are from one run and can vary.
