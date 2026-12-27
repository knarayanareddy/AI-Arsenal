# Slice 21 — tools-5

Summary: 1 entry, 1 refreshed, 0 source-unreachable, 2 notable corrections.

## Entries

- `content/tools/serving-and-deployment/xiurouter.md` — refreshed: product rebranded from XiuRouter to XiuAI (XiuLab Inc); `url` updated to canonical `https://xiu.ai/` (old `router.xiu.ai/` redirects there); pricing link updated to `https://xiu.ai/pricing`; `pricing_detail` clarified (per-1M-token input/output/cache rates); Overview notes the console still lives at `router.xiu.ai`; `last_reviewed: 2026-12-27`, `reviewed_by: ai-assisted`, dated `enrichment_notes`, footer date updated.

## Notable corrections

- Brand and canonical site URL changed: XiuRouter → XiuAI, `https://xiu.ai/`. The API base (`https://router-api.xiu.ai/v1`) and console (`https://router.xiu.ai`) still use the router hostnames.
- Pricing URL moved from `/en/pricing` to `https://xiu.ai/pricing`; `pricing_detail` now describes the published per-1M-token input, output, cache-read, and cache-write rates.

## Sources checked (2026-12-27)

- `https://router.xiu.ai/` → HTTP 200, redirects to `https://xiu.ai/`; page confirms four protocol routes (OpenAI Responses, Chat Completions, Anthropic Messages, Gemini GenerateContent), scoped API keys with spending limits/models/expiration, and per-request usage/cost records.
- `https://xiu.ai/pricing` → HTTP 200; 44 models, USD per 1M tokens, pay-as-you-go, no free tier stated.
- `https://docs.xiu.ai/router/` → HTTP 200; base URL `https://router-api.xiu.ai/v1`, console at `https://router.xiu.ai`, usage records and pricing catalog confirmed.

## Sources unreachable

None.
