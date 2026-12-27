---
id: mistral-ai
name: Mistral AI
type: tool
job:
  - production-serving
  - prototyping
description: Mistral's hosted inference API for generalist, OCR, audio, and embedding models, with batch and EU endpoint options
url: https://mistral.ai/
cost_model: usage-based
pricing_detail: "Pay-as-you-go per 1M tokens: Mistral Large 4 $0.70 in / $2.10 out; Mistral Small 4 $0.15 / $0.60; Mistral 5 Flash $0.21 / $0.60; OCR 4.1 $4 per 1k pages."
tags:
  - llm
  - inference
  - cloud
  - multimodal
  - embeddings
maturity: production
stack:
  - python
  - typescript
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.mistral.ai/
github_url: null
alternatives:
  - openai-api
  - gemini-api
  - anthropic-api
  - cohere
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Good fit when you want one API for text, OCR, audio, and embeddings with EU endpoint options; API access requires billing and there is no documented free tier."
status: active
phase: model-layer
audience:
  - production
  - prototype
best_when:
  - "You want a single hosted API for generalist text models, document OCR, speech transcription, and embeddings."
  - "Your data-processing requirements call for the EU inference endpoints Mistral offers for supported models."
avoid_when:
  - "You need a free API tier to test; Mistral's quickstart requires an account on a plan with API access and a payment method."
  - "You want to self-host the same models under an open licence; that is a separate deployment path from this hosted API."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: mistral.ai/pricing, docs.mistral.ai pricing and chat quickstart. Independent: Socket Journal comparison (https://socketjournal.com/mistral-api-vs-openai-api) checked pricing, rate-limit tier transparency, training opt-out and 30-day retention. No API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Mistral AI's developer platform exposes a hosted inference API for its generalist, OCR, audio, and embedding models. The API follows a chat-completions shape for text and has dedicated endpoints for vision, document OCR, speech, embeddings, and batch processing. A separate Studio console is used to create API keys and manage billing; the docs state that API access requires a plan with billing configured.

## Why It's in the Arsenal

Mistral is a European model vendor with both proprietary hosted models and open-weight releases. For engineering teams, the API is notable because it bundles text, OCR, speech, and embeddings behind one credential, and offers regional inference endpoints for supported models. It is a practical alternative when procurement or data-residency requirements favour an EU provider, or when a pipeline needs OCR and chat models from the same vendor.

## Key Features

- Generalist text and multimodal models including Mistral Large 4, Mistral Small 4, Mistral 5 Flash, and Mistral 5 Nano.
- OCR models priced per 1,000 pages (OCR 4.1 at $4, OCR 3 at $2).
- Audio transcription and text-to-speech models, plus text and code embedding models.
- Batch processing at reduced rates, prompt caching, predicted outputs, and priority tiers.
- Global or EU inference endpoints for supported models, with a 10% regional surcharge.

## Architecture / How It Works

The API is reached at `api.mistral.ai/v1/chat/completions` for chat and through dedicated endpoints or methods for other modalities. A request names a model and messages; the platform routes it to the appropriate model family and returns JSON with choices and usage. Regional requests use EU endpoints for models that support them, at a listed 10% premium. Most models bill per million input and output tokens; OCR bills per page, speech per minute or character, and some tool APIs per call. Batch pricing is generally 50% of standard rates.

## Getting Started

Create an API key in the Studio console, configure billing, and send the documented curl request:

```bash
export MISTRAL_API_KEY="your-api-key"
curl https://api.mistral.ai/v1/chat/completions \
  -H "Authorization: Bearer $MISTRAL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mistral-small-latest",
    "messages": [{"role": "user", "content": "Hello, Mistral!"}]
  }'
```

The SDK quickstart uses `mistralai` in Python or `@mistralai/mistralai` in TypeScript.

## Use Cases

1. **Document processing pipeline**: combine OCR 4.1 page extraction with a text model in the same vendor account.
2. **EU-hosted assistant**: use EU inference endpoints where data-processing requirements call for regional routing.
3. **Batch classification**: run large request sets through batch pricing when near-real-time responses are unnecessary.

## Strengths

- One platform covers text, OCR, audio, and embeddings, which simplifies vendor management for multimodal pipelines.
- EU inference endpoints and open-weight model options make it an option for European data-governance reviews.
- Published batch, caching, and regional pricing gives teams several cost levers.

## Limitations / When NOT to Use

The docs state that creating an API key requires an account on a plan with API access and adding a payment method; there is no documented free API tier, and the free consumer plan is a separate product. This entry describes the hosted API, not self-hosting the company's open-weight models, which requires separate infrastructure. Prices vary by model and modality, and regional endpoints add 10%. Model names and catalog availability change; validate the current model list and pricing before production rollout.

## Integration Patterns

- Wrap Mistral in the same model-provider adapter as your other LLM backends so prompts and fallbacks stay provider-neutral.
- Use OCR for page-level text extraction, then feed the text to a chat model rather than sending whole PDFs to the generalist endpoint.
- Batch non-interactive jobs and compare the batch discount against the latency your pipeline can tolerate.
- Keep data-residency routing explicit in configuration so requests do not silently leave the intended region.

## Resources

- [Mistral AI](https://mistral.ai/)
- [Pricing](https://mistral.ai/pricing)
- [API pricing](https://docs.mistral.ai/inference/pricing)
- [API quickstart](https://docs.mistral.ai/inference/quickstarts/send-your-first-request)
- [Documentation](https://docs.mistral.ai/)

## Buzz & Reception

No independent third-party benchmark was verified in this pass; an independent comparison at Socket Journal covers pricing, rate-limit tier transparency, training opt-out and retention. The official pricing and quickstart pages supplied the rates, model names, billing requirement, and example above. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
