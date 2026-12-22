# Task-specific recommendations

1 = light, 2 = balanced, 3 = frontier. Sources document positioning, capabilities or availability. The numeric mapping is editorial judgment and is not a measured accuracy guarantee. In particular, inference price alone cannot establish quality. Keep the same model when no cheaper eligible option is found. If the baseline falls below the requested tier, surface a warning.

|Provider and model|Chat|Tagging|Summary|Code|RAG|Agent|Reason|
|---|---|---|---|---|---|---|---|
|[OpenAI GPT-6.3 Astra](https://developers.openai.com/api/docs/models/)|3|3|3|3|3|3|Highest priced Astra reasoning class.|
|[OpenAI GPT-6.2 Sol](https://developers.openai.com/api/docs/models/)|2|3|3|3|3|2|General-purpose Sol, conservative on long agents.|
|[OpenAI GPT-6 Luna](https://developers.openai.com/api/docs/models/)|1|2|1|1|1|1|Low-cost Luna for constrained outputs.|
|[Anthropic Claude Fable 5.2](https://platform.claude.com/docs/en/docs/about-claude/pricing)|3|3|3|3|3|3|Provider highlights long-horizon reasoning.|
|[Anthropic Claude Opus 5.6](https://platform.claude.com/docs/en/docs/about-claude/pricing)|3|3|3|3|3|3|Designed for sustained coding and knowledge work.|
|[Anthropic Claude Sonnet 5.6](https://platform.claude.com/docs/en/docs/about-claude/pricing)|2|2|3|3|3|3|Best fit for multi-step coding, broader chat remains balanced.|
|[Anthropic Claude Haiku 5.5](https://platform.claude.com/docs/en/docs/about-claude/pricing)|1|2|1|1|1|1|Explicitly optimized for classification and extraction.|
|[Google Gemini Carbon](https://ai.google.dev/gemini-api/docs/pricing)|3|3|3|3|3|3|Provider highlights advanced reasoning and autonomous agents.|
|[Google Gemini Hydrogen](https://ai.google.dev/gemini-api/docs/pricing)|2|2|2|2|2|2|Everyday coding and agents, limited evidence of frontier accuracy.|
|[Google Gemini Helium](https://ai.google.dev/gemini-api/docs/pricing)|2|2|2|2|2|1|High-throughput subagents, conservative for long plans.|
|[Mistral Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)|2|2|2|2|2|2|General-purpose flagship with structured output.|
|[Mistral Mistral Small 4](https://docs.mistral.ai/models/mistral-small-4-0-26-03)|1|2|2|1|2|1|Small instruction model, prefer bounded summaries and tagging.|
|[Mistral Ministral 3 3B](https://docs.mistral.ai/models/ministral-3-3b-25-12)|1|1|1|1|1|1|Three billion parameters, test on narrow inputs.|
|[DeepSeek DeepSeek V4 Pro · peak](https://api-docs.deepseek.com/quick_start/pricing)|2|2|2|3|2|3|Reasoning mode and tools, assess generated code before rollout.|
|[DeepSeek DeepSeek V4.1 Flash · peak](https://api-docs.deepseek.com/quick_start/pricing)|2|2|2|2|2|2|Tool support with lower priced inference.|
|[Together Kimi K3](https://docs.together.ai/docs/serverless-models)|2|2|2|3|2|3|Reasoning candidate for code and tool workflows.|
|[Together GLM-5.2](https://docs.together.ai/docs/serverless-models)|2|2|2|2|2|2|General-purpose hosted model.|
|[Together Qwen3.5 9B](https://docs.together.ai/docs/serverless-models)|1|2|1|1|1|1|Compact open weights, prioritize constrained labels.|

DeepSeek's current direct API lists two distinct text models. Both support thinking and non-thinking modes. The app lists the two products once each to avoid inventing a third tier. Together provides a separate hosted open-weight catalog.

Before switching, replay redacted requests and measure tagging recall, unsupported summary claims, test pass rate, citation accuracy and completed tool sequences against the incumbent. Only route pre-screened easy requests to a lower tier.
