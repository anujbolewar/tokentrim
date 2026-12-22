# USD per million text tokens

Standard rates for short requests up to 100,000 input tokens. Cache write means the modeled cost of a miss or first write. Where a vendor has a separate premium we use Anthropic five-minute writes and ordinary OpenAI automatic caching. Cache thresholds and hit frequencies are scenario assumptions. A zero batch percentage indicates no modeled discount. Verify support for each account and model before committing.

## OpenAI
- GPT-6.3 Astra: input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $8 / read $0.4 per 1M tokens, assumed minimum 1024 · batch 50% — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- GPT-6.2 Sol: input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $2 / read $0.1 per 1M tokens, assumed minimum 1024 · batch 50% — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- GPT-6 Luna: input $0.1 / output $0.5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $0.1 / read $0.01 per 1M tokens, assumed minimum 1024 · batch 50% — https://developers.openai.com/api/docs/pricing — checked 2026-12-22

## Anthropic
- Claude Fable 5.2: input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Prompt caching: write or miss $10 / read $0.2 per 1M tokens, assumed minimum 4096 · batch 50% — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Claude Opus 5.6: input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Prompt caching: write or miss $5 / read $0.2 per 1M tokens, assumed minimum 4096 · batch 50% — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Claude Sonnet 5.6: input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Prompt caching: write or miss $2.5 / read $0.1 per 1M tokens, assumed minimum 4096 · batch 50% — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Claude Haiku 5.5: input $0.1 / output $0.5 per 1M tokens — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22
- Prompt caching: write or miss $0.125 / read $0.01 per 1M tokens, assumed minimum 4096 · batch 50% — https://platform.claude.com/docs/en/docs/about-claude/pricing — checked 2026-12-22

## Google
- Gemini Carbon: input $4 / output $20 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $4 / read $0.2 per 1M tokens, assumed minimum 4096 · batch 50% — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Gemini Hydrogen: input $1.5 / output $7.5 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $1.5 / read $0.075 per 1M tokens, assumed minimum 4096 · batch 50% — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Gemini Helium: input $1.5 / output $7.5 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Prompt caching: write or miss $1.5 / read $0.075 per 1M tokens, assumed minimum 4096 · batch 50% — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22

## Mistral
- Mistral Large 4: input $0.7 / output $2.1 per 1M tokens — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-22
- Prompt caching: write or miss $0.7 / read $0.07 per 1M tokens, assumed minimum 1024 · batch 50% — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-22
- Mistral Small 4: input $0.15 / output $0.6 per 1M tokens — https://docs.mistral.ai/models/mistral-small-4-0-26-03 — checked 2026-12-22
- Prompt caching: excluded · batch 50% — https://docs.mistral.ai/models/mistral-small-4-0-26-03 — checked 2026-12-22
- Ministral 3 3B: input $0.1 / output $0.1 per 1M tokens — https://docs.mistral.ai/models/ministral-3-3b-25-12 — checked 2026-12-22
- Prompt caching: excluded · batch 50% — https://docs.mistral.ai/models/ministral-3-3b-25-12 — checked 2026-12-22

## DeepSeek
- DeepSeek V4 Pro · peak: input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- Prompt caching: write or miss $1.32 / read $0.044 per 1M tokens, assumed minimum 64 · batch 0% — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- DeepSeek V4.1 Flash · peak: input $0.3 / output $1.2 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22
- Prompt caching: write or miss $0.3 / read $0.006 per 1M tokens, assumed minimum 64 · batch 0% — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-22

## Together
- Kimi K3: input $3 / output $15 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Prompt caching: write or miss $3 / read $0.3 per 1M tokens, assumed minimum 1024 · batch 0% — https://www.together.ai/pricing — checked 2026-12-22
- GLM-5.2: input $1.4 / output $4.4 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Prompt caching: write or miss $1.4 / read $0.26 per 1M tokens, assumed minimum 1024 · batch 0% — https://www.together.ai/pricing — checked 2026-12-22
- Qwen3.5 9B: input $0.17 / output $0.25 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Prompt caching: excluded · batch 0% — https://www.together.ai/pricing — checked 2026-12-22

Mistral's [pricing FAQ](https://mistral.ai/pricing) gives a 50% batch discount. Where its example differs from a model page, the model-specific rate wins. DeepSeek peak prices apply on working days 01:00–04:00 and 06:00–10:00 UTC excluding Chinese public holidays. Off-peak price is half and is excluded from this conservative comparison. Together is the hosted open-weight option. Prices exclude taxes, tools, storage, free quotas and reasoning tokens outside the user's stated output.

The fictional 20% commitment comes from the brief. The 80% hit assumption and 30% easy-traffic assumption require workload validation. The intake service has a separate cost budget explained in ARCHITECTURE.md.
