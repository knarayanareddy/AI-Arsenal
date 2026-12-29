---
id: ferro-model-catalog
name: Ferro Labs Model Catalog
type: tool
job:
  - model-registry
description: "Open-source, auditable catalog of LLM pricing, capabilities, lifecycle and provider metadata for gateways, cost tracking and governance"
url: https://www.ferrolabs.ai/models
cost_model: open-source
pricing_detail: "Apache-2.0 data and Go build pipeline; free to self-host. The hosted catalog browser and Ferro AI Gateway are separate products."
tags: [llm, data, routing, self-hosted]
maturity: beta
stack: [go]
free_tier: true
free_tier_limits: "Apache-2.0 catalog and pipeline are free to self-host; hosted products are separate."
self_hostable: true
open_source: true
source_url: https://github.com/ferro-labs/model-catalog
docs_url: https://github.com/ferro-labs/model-catalog
github_url: https://github.com/ferro-labs/model-catalog
alternatives: [hugging-face-hub]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Open, auditable model catalog with weekly CalVer releases; the community is small and metadata accuracy depends on upstream provider APIs."
status: active
phase: model-layer
audience: [prototype, production]
best_when:
  - "You are building a gateway, cost tracker or model selector and want a self-hosted, versioned catalog of prices, capabilities and lifecycle states."
  - "You need to audit where a model's pricing or capability record came from rather than trusting a vendor dashboard."
avoid_when:
  - "You need a vendor-backed SLA or guaranteed completeness across every provider; this is a small community data project."
  - "You want a runtime gateway itself; the catalog is data and a build pipeline, while Ferro AI Gateway is a separate project."
version_tracked: "v2026.12.21"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: release v2026.12.21 (2026-12-22), README, architecture docs and ferrolabs.ai/models. Apache-2.0 Go pipeline compiles YAML model files into JSON; release reports 3,018 models across 83 providers, site 2,973, README 2,551. Repo 4 stars, pushed 2026-12-28; no hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** Ferro Labs Model Catalog is an Apache-2.0 dataset and Go build pipeline that turns one YAML file per model into JSON artifacts with pricing, capabilities and lifecycle metadata. It is for gateways and cost tools that need auditable model records, not a hosted gateway itself.

## Overview

The Ferro Labs Model Catalog is an open-source database of AI model records maintained by Ferro Labs AI. Each model has a YAML file under a provider folder; a Go pipeline validates those files and compiles them into a catalog JSON artifact and per-provider JSON files. The catalog feeds the Ferro Labs AI Gateway and is also published as a hosted browser at ferrolabs.ai/models.

The project was created on 2026-04-28 and published its weekly CalVer release v2026.12.21 on 2026-12-22. That release reports 3,018 models across 83 providers. The hosted browser showed 2,973 models on 2026-12-28, while the README top line said 2,551, so users should treat counts as moving snapshots rather than a fixed inventory. The repository had 4 stars and had been pushed on 2026-12-28.

## Why It's in the Arsenal

Model routing, cost tracking and model-selection tools all need the same facts: which models exist, what they cost, what modes and capabilities they support, and whether they are in preview, generally available or deprecated. Maintaining that data separately in every gateway is expensive and drifts quickly. A schema-validated, versioned catalog with a public release artifact is a practical alternative.

What makes this entry interesting is the audit trail. Every record has a source URL and an update date, pricing fields are explicit about null versus zero, and the build pipeline runs validation and build checks before a release. The catalog also includes provider-specific wrappers for gateways such as OpenRouter, Bedrock, Azure and Vertex, which is useful when one model ID appears under several providers.

## Key Features

- One YAML source file per model, grouped by provider, with schema validation and git history.
- Go build pipeline that emits `dist/catalog.json`, per-provider JSON and a manifest.
- Pricing fields for input, output, cache read/write, reasoning, image, audio, embedding, fine-tuning and other modes.
- Capability flags such as vision, function calling, parallel tool calls, JSON mode, response schema, prompt caching, reasoning, streaming and fine-tuning.
- Lifecycle status values for preview, GA, deprecated, sunset and legacy, plus tier and successor metadata.
- Provider wrapper records for gateways and clouds, including OpenRouter, Bedrock, Azure, Vertex AI and others.
- Weekly CalVer releases with a hosted searchable browser and a machine-readable latest release artifact.

## Architecture / How It Works

The architecture has three layers. The source of truth is YAML files at `providers/<provider>/models/<model-id>.yaml`, edited by contributors and checked by a validation workflow. A Go build pipeline compiles those files into JSON distributions: one combined catalog, one file per provider and a manifest. A weekly scraper pulls from external oracles such as the OpenRouter API and models.dev, then opens pull requests so humans review changes before they merge.

Each model record captures pricing, capabilities, lifecycle, mode, context window, maximum output tokens, source URL and last update date. `mode` is defined as the provider's invocation contract, not a capability label, which prevents a model's feature list from being confused with how it is called. Pricing is expressed in US dollars per one million tokens; a null rate means the field does not apply to that mode, while zero means free. The hosted browser and the JSON release artifact are two views of the same data, and the CI workflows run validation and build checks on every pull request.

## Getting Started

Consumers can fetch the latest catalog JSON directly from the release and inspect a model record:

```bash
curl -sL https://github.com/ferro-labs/model-catalog/releases/latest/download/catalog.json | \
  python3 -c "import json,sys; m=json.load(sys.stdin)['openai/gpt-4o']; print(m['pricing']['input_per_m_tokens'], m['pricing']['output_per_m_tokens'], m['context_window'])"
```

To contribute or self-host, clone the repository, edit the relevant YAML model file under `providers/`, and run the validation and build workflows. Readers can also browse the same records at ferrolabs.ai/models. Pin a specific CalVer tag for production use rather than pulling `latest` on every request, so a catalog refresh does not change prices or capabilities without a reviewed change in your own system.

## Use Cases

1. **Gateway cost calculation**: load the catalog into an OpenAI-compatible proxy to compute per-request cost and route by price, context window or capabilities.
2. **Model selection UI**: show models and prices across 80-plus providers without maintaining a separate database.
3. **Governance and deprecation tracking**: flag models in preview, legacy, deprecated or sunset status and map successor IDs before a provider removes an endpoint.

## Strengths

- Open YAML source and git history make pricing and capability changes reviewable.
- The Go pipeline produces machine-readable artifacts for gateways, billing systems and coding agents.
- Explicit null-versus-zero pricing semantics avoid treating missing rates as free.
- Provider wrapper records handle models offered through multiple gateways and clouds.

## Limitations / When NOT to Use

- The project is small: 4 stars and a single maintainer/org repository on 2026-12-28. It does not offer a support SLA or guaranteed coverage for new models on launch day.
- Catalog accuracy depends on upstream provider APIs and weekly scraping. Prices and lifecycle states can lag a provider's live console, and the release, README and hosted site already showed different model counts on the same day.
- It is a catalog, not a gateway or model-serving runtime. Teams that need routing, budgets and fallbacks must use the separate Ferro AI Gateway or another gateway and load this data into it.
- The data adopts the upstream provider's terms and source URLs. Review licensing and attribution requirements before redistributing a derived catalog commercially.
- No independent audit of the catalog's price accuracy was found on 2026-12-28.

## Integration Patterns

- Pin a release artifact for production cost calculations and run a scheduled diff against the next weekly release so changes are reviewed before rollout.
- Pair the catalog with OpenRouter, LiteLLM or a self-hosted gateway to turn model metadata into routing and budget decisions.
- Use the lifecycle and successor fields in a deprecation job that opens issues or alerts when a model your service depends on moves to legacy or sunset.
- For a simpler registry, compare with Hugging Face Hub for model weights and cards; the Ferro catalog covers provider pricing and capabilities rather than hosting model files.

## Resources

- [Ferro Labs Model Catalog browser](https://www.ferrolabs.ai/models)
- [Ferro Labs Model Catalog repository](https://github.com/ferro-labs/model-catalog)
- [Latest release](https://github.com/ferro-labs/model-catalog/releases/latest)
- [Catalog architecture](https://github.com/ferro-labs/model-catalog/blob/main/docs/architecture.md)
- [Ferro AI Gateway cost-tracking docs](https://docs.ferrolabs.ai/guides/cost-tracking)

## Buzz & Reception

The v2026.12.21 release was published on 2026-12-22 and summarized 3,018 models and 83 providers. The repository had 4 stars on 2026-12-28. No independent review or benchmark was found; the documentation and release notes are the primary evidence for its data model and workflow.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
