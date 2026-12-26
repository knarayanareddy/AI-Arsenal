---
id: "set-stable-model-aliases"
title: "Set Stable Model Aliases with --served-model-name"
category: "production-gotchas"
tags:
  - "inference"
  - "self-hosted"
difficulty: "beginner"
impact: "medium"
time_to_implement: "10 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~10 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "openai-compatible-api"
  - "vllm-serving"
gotchas:
  - "When several aliases are passed, responses use the first name and Prometheus metrics carry only the first name as model_name, so dashboards can split or merge series unexpectedly."
  - "A LoRA adapter has its own served name; registering an alias for the base model does not make adapter requests resolve."
metrics: []
related_tips:
  - "set-max-lora-rank-for-multi-lora-serving"
  - "pin-snapshots-and-serve-offline"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/stable/cli/serve"
enrichment_notes: "Checked 2026-12-26: vLLM CLI docs (--served-model-name defaults to --model; multiple aliases; first used in responses/metrics). Independent vLLM forum thread (https://discuss.vllm.ai/t/served-model-name-and-model/2277) confirms it remains the way to set API-visible names. No local API test."
---

## What & Why

Without `--served-model-name`, vLLM uses the value passed to `--model` as the model name in the API. That value can be a Hugging Face repository ID or a local filesystem path. When a deployment moves from a Hub ID to a mounted snapshot path, or changes the path between releases, every client that sends the old name gets a model-not-found error. A stable alias separates the public API name from the storage location.

## Before / After

**Before:** the server starts with `--model /models/qwen3-8b-instruct`, while clients send `"model": "Qwen/Qwen3-8B-Instruct"`. Requests fail with a 404-style "model does not exist" error, and `/v1/models` lists only the path.

**After:** add `--served-model-name qwen3-8b-chat` on every replica. Clients send `"model": "qwen3-8b-chat"`. The weights can move from `/models/...` to a HF cache without changing client configuration.

## Implementation

Choose one public name per route and use it in the OpenAI-compatible request.

```bash
vllm serve /models/qwen3-8b-instruct \
  --served-model-name qwen3-8b-chat
```

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="token")
response = client.chat.completions.create(
    model="qwen3-8b-chat",
    messages=[{"role": "user", "content": "Summarise this ticket."}],
)
```

Set the same alias on every replica behind the load balancer. If you pass several names, the first one is the name returned in responses and emitted in the `model_name` Prometheus label.

## Gotchas

- A client that discovered the old path from `/v1/models` can cache it for a long time; publish the alias and retire the old name deliberately.
- Monitoring that groups by `model` or `model_name` needs the alias, not the weights path, or dashboards break on every storage change.
- Proxies and gateways sometimes rewrite the `model` field. Check the name that reaches vLLM, not only the name in the client config.
- Version the alias when you need side-by-side canaries, for example `qwen3-8b-chat-v1` and `qwen3-8b-chat-v2`.

## When NOT to Apply

- A single developer instance that is never addressed by a client other than an ad-hoc curl call.
- Deployments where the gateway already owns stable public names and rewrites the model field before it reaches the engine. In that case keep the gateway alias map as the source of truth.

## Verification

Call `GET /v1/models` and confirm the alias is listed. Send a completion request with the alias and inspect the `model` field in the response. Check one Prometheus sample for the `model_name` label. Then restart with the same alias pointing at a different path and repeat the request to confirm clients need no change.
