---
id: kunavo
name: Kunavo
type: tool
job:
  - production-serving
  - prototyping
description: A prepaid API gateway for text and media models with separate usage records and monthly spending limits for each application key
url: https://kunavo.com/
cost_model: usage-based
pricing_detail: Prepaid in US dollars. Chat rates depend on input and output tokens. Media jobs have separate units and prices.
tags:
  - llm
  - inference
  - multimodal
  - streaming
maturity: beta
stack:
  - polyglot
free_tier: false
self_hostable: false
open_source: false
source_url: null
docs_url: https://kunavo.com/docs
github_url: null
alternatives:
  - openrouter
  - litellm
  - portkey
integrates_with: []
added_date: '2026-12-16'
last_reviewed: '2026-12-26'
added_by: cooldk
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: A local replay confirms how a client chooses its API path. Independent reports comparing live requests with settled charges would strengthen the evidence.
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - A desktop assistant and a batch worker share one prepaid balance but need separate budgets and usage histories.
  - Your client can set both the API base URL and the chat protocol.
avoid_when:
  - Prompts must remain on a private network or the gateway must run on your own servers.
  - Your billing job needs one application key to read every other key's usage.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: kunavo.com and docs. Independent: HList Kunavo review (https://hlist.cc/tools/kunavo) confirms OpenAI-compatible gateway and prepaid balance from $10, and notes vendor claims of lower prices/failover are not independently tested. Operator submission; no hands-on test."
buzz_sources: []
---

## Overview

A chat client may load Kunavo's model list successfully and still send its
first message to the wrong endpoint. The gateway serves several model families
under a common API root. The application selects a protocol, a model ID and a
key. Each choice affects a different part of the request.

## Why It's in the Arsenal

Kunavo gives teams a way to separate costs while comparing clients against
the same model. Give each client its own key, record the route it used and
compare token counts for the same UTC interval. A desktop client may send an
extra request to generate a conversation title.

## Key Features

- Chat Completions with streaming, plus a separate Anthropic Messages route.
- A model catalog with endpoint metadata for distinguishing chat from media.
- Monthly limits per API key and usage totals grouped by day, hour or model.

## Architecture / How It Works

The client sends a bearer token to the gateway. A model picker reads
`GET /v1/models`. For a Chat Completions picker, retain the entries whose
`kunavo.endpoint` is `chat` and pass the exact `id` to
`POST /v1/chat/completions`. Kunavo translates the upstream event stream into
OpenAI deltas for Claude requests. An image generation job uses a different
request body and route even when its ID came from the same list.

## Getting Started

Set `KUNAVO_API_KEY` in the environment of a trusted local process. This
Python example reads the catalog without generating a completion.

```python
import json
import os
from urllib.request import Request, urlopen

request = Request(
    "https://api.kunavo.com/v1/models",
    headers={"Authorization": "Bearer " + os.environ["KUNAVO_API_KEY"]},
)
with urlopen(request, timeout=15) as response:
    models = json.load(response)["data"]

for model in models:
    if (model.get("kunavo") or {}).get("endpoint") == "chat":
        print(model["id"])
```

If the list is empty, inspect the returned metadata before enabling a model.
A live chat request sends the prompt to the service and can incur charges.

## Use Cases

1. Test a custom provider in a desktop assistant. Record the model ID and
   final POST path so a failed send can be reproduced independently of the UI.
2. Give a batch summarizer its own monthly cap. Compare the worker's job log
   with daily model totals from the same key.

## Strengths

- A client can build a chat picker from endpoint metadata even when new
  image or video models appear in the catalog.
- A worker can query its own spend without needing access to the account
  dashboard or another application's credentials.

## Limitations / When NOT to Use

- Requests pass through an external service. An installation that requires
  local processing needs a different deployment model.
- `GET /v1/usage` covers only the calling key. Sharing a key between workers
  loses the per-worker breakdown. The API uses UTC day boundaries, so a
  local billing day can cross two reporting buckets.

## Integration Patterns

In DeepChat v1.1.5, add a custom provider and set the base URL to
`https://api.kunavo.com/v1`. Choose **OpenAI Completions** for
`/v1/chat/completions`. The **OpenAI** option selects `/v1/responses`.
Both settings can load the same model list. To diagnose an unexpected 404,
check the preview and compare the path with the route your selected model
supports before changing keys.

## Resources

- [Authentication and spending limits](https://kunavo.com/docs/authentication)
- [Model discovery and endpoint metadata](https://kunavo.com/llms.txt)
- [Chat request and streaming formats](https://kunavo.com/docs/chat)
- [Usage query parameters](https://kunavo.com/docs/usage)
- [Model rates and billing units](https://kunavo.com/pricing)
- [DeepChat v1.1.5 custom provider form](https://github.com/ThinkInAIXYZ/deepchat/blob/v1.1.5/src/renderer/settings/components/AddProviderFlow.vue)
- [Operator's local route replay](https://github.com/cooldk/kunavo-examples/blob/main/deepchat-routing/README.md)

## Buzz & Reception

The operator tested a locally built DeepChat host against a synthetic server.
The server accepted model discovery for both settings and deliberately
rejected the Responses path. That exercise checks client routing only.
Independent measurements of live reliability and billing accuracy remain open.

---
*Catalog entry prepared 2026-12-16 by @cooldk with AI assistance. Reviewed 2026-12-26 against official docs and HList's independent review; human review remains a separate step.*
