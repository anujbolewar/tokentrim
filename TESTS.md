# Automated checks
Run `npm install` then `npm test`. All cases reside in test/core.test.js. The provider grid covers 17 × 3 × 6 scenarios.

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
