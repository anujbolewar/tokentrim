# Task-specific tiers
Provisional judgments. Provider documentation links require review against exact model revisions. DeepSeek chat and reasoning are two modes of one model, leaving a catalog gap. Confirm available tiers and document any unavoidable limitation.

1 = light, 2 = balanced, 3 = frontier. Treat the numbers as hypotheses. Simple tagging has a constrained output vocabulary, so smaller instruction models can receive a higher score there. Multi-step tools and generation require consistent decisions across steps. Demote small models on these tasks until measured. The current code keeps a cheaper existing model with a warning if upgrading to the desired tier costs more.

|Provider and model|Chat|Tagging|Summary|Code|RAG|Agent|
|---|---|---|---|---|---|---|
|[OpenAI GPT-4.1](https://platform.openai.com/docs/models)|3|3|3|3|3|3|
|[OpenAI GPT-4.1 mini](https://platform.openai.com/docs/models)|2|2|2|2|2|2|
|[OpenAI GPT-4.1 nano](https://platform.openai.com/docs/models)|1|2|1|1|1|1|
|[Anthropic Claude Opus 4.1](https://docs.anthropic.com/en/docs/about-claude/models/overview)|3|3|3|3|3|3|
|[Anthropic Claude Sonnet 4](https://docs.anthropic.com/en/docs/about-claude/models/overview)|3|3|3|3|3|3|
|[Anthropic Claude Haiku 3.5](https://docs.anthropic.com/en/docs/about-claude/models/overview)|2|2|2|1|2|1|
|[Google Gemini 2.5 Pro](https://ai.google.dev/gemini-api/docs/models)|3|3|3|3|3|3|
|[Google Gemini 2.5 Flash](https://ai.google.dev/gemini-api/docs/models)|2|2|2|2|2|2|
|[Google Gemini 2.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models)|1|2|1|1|1|1|
|[Mistral Mistral Large 2](https://docs.mistral.ai/getting-started/models/)|2|2|2|2|2|2|
|[Mistral Mistral Medium 3](https://docs.mistral.ai/getting-started/models/)|2|2|2|2|2|1|
|[Mistral Mistral Small 3.1](https://docs.mistral.ai/getting-started/models/)|1|2|1|1|1|1|
|[DeepSeek DeepSeek V3.2 Chat](https://api-docs.deepseek.com/)|2|2|2|2|2|2|
|[DeepSeek DeepSeek V3.2 Reasoner](https://api-docs.deepseek.com/)|2|2|2|3|2|3|
|[Groq Llama 3.3 70B](https://console.groq.com/docs/models)|2|2|2|1|2|2|
|[Groq Llama 4 Scout](https://console.groq.com/docs/models)|1|2|2|1|2|1|
|[Groq Llama 3.1 8B](https://console.groq.com/docs/models)|1|1|1|1|1|1|

Before switching, replay a redacted sample by task. Compare extraction precision and recall, summary factual errors, passing code tests, citation support and successful tool sequences. Keep high-risk traffic on its existing model until the user approves the measured quality change.
