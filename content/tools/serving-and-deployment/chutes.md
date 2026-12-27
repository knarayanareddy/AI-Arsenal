---
id: chutes
name: Chutes
type: tool
job:
  - production-serving
  - deployment
description: Decentralized inference network for open models with OpenAI-compatible APIs, prepaid credits and TEE confidential compute
url: https://chutes.ai/
cost_model: usage-based
pricing_detail: Prepaid credits pay each model's per-token input and output rates. Confidential containers, VMs, sandboxes and custom Chutes are separate compute products; no subscription or free tier is shown.
tags:
  - inference
  - cloud
  - security
  - efficiency
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://chutes.ai/docs
github_url: null
alternatives:
  - together-ai
  - groq
  - parasail
  - openrouter
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Decentralized open-model inference with OpenAI-compatible APIs, prepaid tokens and TEE confidential compute; useful for privacy-sensitive workloads, though capacity and privacy claims need validation.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You want OpenAI-compatible access to open-weight language, image, audio, video and embedding models with prepaid usage instead of a subscription.
  - You need TEE-based confidential inference or a custom model deployed as a private API.
  - You can tolerate a decentralized compute network and verify attestation evidence for sensitive workloads.
avoid_when:
  - You need a single hyperscaler region, proprietary frontier models or a conventional enterprise SLA.
  - Your procurement requires proven independent audits of network providers before any sensitive data is processed.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: chutes.ai/docs and pricing; base URL llm.chutes.ai/v1. Independent: GenGrades Chutes review (https://gengrades.com/chutes) confirms Bittensor SN64 decentralized inference, TEE models, and the free tier ended 2026-03-15. Prepaid credits, no free tier shown. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Chutes is an inference network built on decentralized GPU capacity. It offers OpenAI-compatible APIs for open models, prepaid token billing, encrypted inference for TEE-capable models, and compute products for containers, VMs and sandboxes. Teams can also deploy a model as a private API through a feature called Custom Chutes.

## Why It's in the Arsenal

Privacy and cost are the two reasons teams look beyond standard model APIs. Chutes combines both claims: open-model inference drawn from a miner-driven network and confidential compute where the client can verify hardware evidence. Those claims are worth tracking as the network evolves, while keeping the usual caution about decentralized capacity and vendor-reported security properties.

## Key Features

- OpenAI-compatible API at `https://llm.chutes.ai/v1` for chat completions, embeddings, images, audio, video, reasoning, tool calling and streaming.
- Prepaid credit balance billed at each model's input and output token rates.
- Encrypted inference for TEE-capable models, with documented client verification steps for hardware evidence.
- Custom Chutes for deploying your own model as a private API.
- Containers, VMs and sandboxes on the ChutesVMs network, including confidential compute machine sizes.
- Model catalogue and pricing tools with a miner leaderboard and GPU inventory view.

## Architecture / How It Works

Chutes coordinates compute providers, called miners, that contribute GPUs to a shared network. A request to `llm.chutes.ai` is scheduled onto available capacity running the requested open model, then billed against the account's prepaid balance. For confidential workloads, compute runs inside a trusted execution environment and the docs describe how a client checks hardware evidence. Custom Chutes packages a private model into an endpoint on the network. Because capacity is contributed by independent operators, performance can vary more than with a single cloud region.

## Getting Started

Create a Chutes account, add prepaid credits, then create an API key with invocation permission and set it as `CHUTES_API_KEY`. List available model IDs and send a chat request:

```bash
export CHUTES_API_KEY="<your key>"
export CHUTES_MODEL="<model id from /v1/models>"
curl --fail --show-error https://llm.chutes.ai/v1/chat/completions \
  -H "Authorization: Bearer $CHUTES_API_KEY" \
  -H "Content-Type: application/json" \
  --data "{\"model\":\"$CHUTES_MODEL\",\"messages\":[{\"role\":\"user\",\"content\":\"Reply with ok\"}]}"
```

The first-request guide also covers Python and JavaScript clients; use `https://llm.chutes.ai/v1` as their base URL.

## Use Cases

- An open-model chat application wants a low-cost per-token API without a monthly subscription.
- A privacy-sensitive inference workload uses TEE models and verifies attestation evidence before sending data.
- A team deploys a fine-tuned model as a private API through Custom Chutes.
- An agent sandbox workload runs on ChutesVMs separate from production inference.

## Strengths

- Broad modality coverage on one OpenAI-compatible endpoint, including image, audio and video models.
- Prepaid token billing avoids idle GPU charges and monthly minimums.
- Confidential-compute and attestation tooling are documented as first-class features.
- Custom Chutes and VM products offer a path from hosted models to private deployment.

## Limitations / When NOT to Use

- The network depends on independent compute providers, so latency, capacity and node reliability are less uniform than a single cloud region.
- TEE protection applies only to TEE-capable models and machine sizes; unencrypted endpoints should not be treated as confidential.
- No free tier is shown, and there is no clear evidence here of a conventional enterprise SLA for shared inference.
- Client-side verification is necessary for strong privacy claims; teams should test attestation and retention behavior themselves.

## Integration Patterns

- Use the OpenAI SDK with the Chutes base URL so existing apps and coding agents can switch models through configuration.
- Keep prepaid balances and usage alerts monitored, then route overflow to a second provider through a gateway.
- For confidential traffic, restrict models and compute to TEE offerings and record attestation verification results.
- Put a gateway in front of Chutes when you need fallback, per-team keys or unified observability across providers.
- Use Custom Chutes for proprietary weights and the shared API for commodity open models.

## Resources

- [Chutes product page](https://chutes.ai/)
- [Chutes documentation](https://chutes.ai/docs)
- [Chutes pricing](https://chutes.ai/pricing)
- [First API request guide](https://chutes.ai/docs/getting-started/first-api-request/)

## Buzz & Reception

Chutes publishes network stats, a miner leaderboard and TEE verification steps; GenGrades' independent review confirms Bittensor SN64 inference and the free-tier change. No hands-on test was run here.
