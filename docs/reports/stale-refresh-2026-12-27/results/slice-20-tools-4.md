# Slice 20 — tools-4 (25 entries)

**Summary:** 25 entries, 25 refreshed, 0 source-unreachable, 14 notable corrections. All 25 now have `last_reviewed: 2026-12-27`, `reviewed_by: ai-assisted`, and a dated `enrichment_notes` record (all under 400 chars). Local Ajv schema check against `schemas/tool.schema.json`: 25/25 pass.

| Path | What changed |
|---|---|
| `content/tools/orchestration/any-agent.md` | Stars 1,181 → 1,271, last push 2026-12-01; README confirms soft deprecation and `mozilla-ai-tinyagent` successor; dates/notes. |
| `content/tools/orchestration/cloudskill.md` | URL changed from dead `cloudskill.ai` / GitHub search to `cloudskill.com`; product details, pricing (£15/seat/month, 5-seat minimum, 14-day trial), docs URL, body, notes. |
| `content/tools/orchestration/composio.md` | Stars 29,134 → 31,767, push 2026-12-26; "1,000+" → "2,500+ toolkits"; pricing/free-tier details from pricing page (Free up to 3 members; Standard $18/seat/month, 10,000 tool calls + $18 credits per seat); dates/notes. |
| `content/tools/orchestration/e2b.md` | Stars 12,897 → 15,389, push 2026-12-26; pricing corrected to Hobby free with one-time $100 credit and Pro from $150/month; Limitations corrected: runtime (`e2b-dev/runtime`, Apache-2.0) and SDKs are open source with a self-host guide; notes. |
| `content/tools/orchestration/empromptu-ai.md` | Repositioned content: HIPAA-compliant apps deployed in customer VPC for regulated industries; pricing tiers (free Explore, Build $75/mo, Launch $400/mo, forward-deployed service); description, body, notes. |
| `content/tools/orchestration/flowise.md` | URL/docs changed to the archived repo/README because `flowiseai.com` and `docs.flowiseai.com` no longer resolve; wind-down timeline added (code freeze 2026-07-29, archive 2026-08-13, EOL 2026-08-31, npm/Docker deprecated); stars 54,424 → 55,626; pricing/free-tier text corrected; dead docs link removed; notes. |
| `content/tools/orchestration/langflow.md` | Stars 151,361 → 157,540, push 2026-12-27; dates/notes. |
| `content/tools/orchestration/memoriq.md` | Entry corrected: `memoriq.ai` did not resolve; live product is `memoriq.me` (`memoriqme/memoriq`, AGPL-3.0 per LICENSE, 16 stars, push 2026-11-01). Rewritten from "closed vendor agent-memory API" to encrypted personal AI-chat vault with free 100 MB hosted tier or self-hosting; URL, licensing, stack, tags, best/avoid, body, resources, notes. |
| `content/tools/orchestration/mirascope.md` | Stars 1,512 → 1,542, push 2026-12-23; dates/notes. |
| `content/tools/orchestration/n8n.md` | Stars 195,670 → 215,685, push 2026-12-27; README confirms 1,500+ integrations and 9,000+ templates; dates/notes. |
| `content/tools/orchestration/orchestraml.md` | Status set to `deprecated`: `orchestraml.com` now redirects to a parked lander page with no product content; body/limitations/resources/notes updated. |
| `content/tools/orchestration/seaticket.md` | Entry updated to current product: Apache-2.0 open source (`seacloud-lab/seaticket`, 17 stars, push 2026-12-25), self-hostable, free cloud tier (1,000 issues, 100 AI credits/month), paid plans $25/$100/$500/mo, no per-seat pricing; description, URLs, pricing, body, notes rewritten. |
| `content/tools/orchestration/strands-agents.md` | Stars 6,483 → 9,568, push 2026-12-25; dates/notes. |
| `content/tools/orchestration/temporal.md` | Stars 21,489 → 25,295, push 2026-12-26; dates/notes. |
| `content/tools/serving-and-deployment/ai-gateway.md` | Name updated to "Agent Router (formerly Envoy AI Gateway)"; `url` changed to `https://theagentrouter.ai` (old URL redirects); stars 2,563, push 2026-12-25; dates/notes. |
| `content/tools/serving-and-deployment/baseten.md` | `free_tier` set to false and `free_tier_limits` to null: Baseten billing docs state no separate free tier or perpetual plan, only one-time unpublished testing credits; Truss 1,263 stars, push 2026-12-23; pricing/body/notes updated. |
| `content/tools/serving-and-deployment/cubesandbox.md` | Stars 8.8k → 13,745, push 2026-12-27; "~3 months public" → public since April 2026; license text clarified (LICENSE says Apache-2.0 except listed third-party components; GitHub still NOASSERTION) in TL;DR, Limitations, notes; body star figures updated. |
| `content/tools/serving-and-deployment/fastapi.md` | Re-verified: stars 104,138 → 105,776, push 2026-12-25; removed unverified open-issue count; Strengths/notes/footer updated. |
| `content/tools/serving-and-deployment/google-vertex-ai.md` | Vertex AI renamed Gemini Enterprise Agent Platform on 2026-04-22, now documented as the Gemini platform: name, description, URL (`cloud.google.com/gemini/platform`), docs, pricing/resources links updated; `$300` credits note; python-aiplatform 913 stars; body/notes/footer updated. |
| `content/tools/serving-and-deployment/kserve.md` | Stars 5,666 → 6,355, push 2026-12-23; CNCF incubating confirmed; dates/notes/footer. |
| `content/tools/serving-and-deployment/kubeai.md` | Stars 1,221 → 1,298, push 2026-12-15; dates/notes/footer/body. |
| `content/tools/serving-and-deployment/openllm.md` | Stars 12,386 → 12,638, push 2026-12-21; Getting Started now shows `openllm hello` quickstart plus `openllm serve`; dates/notes/footer. |
| `content/tools/serving-and-deployment/ray-serve.md` | Stars 43,161 → 44,656, push 2026-12-27; dates/notes/footer. |
| `content/tools/serving-and-deployment/skypilot.md` | Stars 10,264 → 11,012, push 2026-12-26; `url`/`docs_url`/resources updated to `docs.skypilot.ai` (old readthedocs/docs.skypilot.co redirect); dates/notes/footer. |
| `content/tools/serving-and-deployment/triton-inference-server.md` | Renamed to NVIDIA Dynamo-Triton (formerly Triton Inference Server); description shortened; URL changed to `developer.nvidia.com/dynamo-triton` (old URL redirects); stars 10,815 → 11,226, push 2026-12-24; body/notes/footer updated. |

## Notable corrections

1. **Memoriq** — wrong domain and wrong product model; rewritten around the live `memoriq.me` open-source chat vault.
2. **Cloudskill** — broken placeholder URL (`cloudskill.ai` did not resolve; entry used a GitHub search URL); now points to `cloudskill.com` with pricing and product details.
3. **Flowise** — company wound down; EOL timeline recorded, dead domains removed, repo archive confirmed.
4. **OrchestraML** — domain parked; status set to `deprecated`.
5. **SeaTicket** — became Apache-2.0 open source with a free cloud tier; entry rewritten from closed freemium product.
6. **Vertex AI** — renamed Gemini Enterprise Agent Platform / Gemini platform; URLs and naming updated.
7. **Triton Inference Server** — renamed Dynamo-Triton; URL and naming updated.
8. **Baseten** — no ongoing free tier; corrected `free_tier` and pricing.
9. **E2B** — free tier is a one-time $100 credit, and the runtime is open source with a self-host guide; corrected both.
10. **CubeSandbox** — license metadata clarified and star/public-age claims updated.
11. **Empromptu AI** — repositioned for regulated industries with VPC deployment and new pricing tiers.
12. **Composio** — 2,500+ toolkits and new seat/tool-call pricing.
13. **Agent Router (Envoy AI Gateway)** — canonical URL changed; name updated.
14. **SkyPilot** — docs domain moved to `docs.skypilot.ai`.

## Sources unreachable

- None left unresolved. `memoriq.ai` (the old URL in the entry) returned HTTP 403 / no product; verified via `memoriq.me`, the GitHub repo and third-party listings instead. `cloudskill.ai` timed out / did not resolve; verified via `cloudskill.com` and third-party listings. `flowiseai.com` and `docs.flowiseai.com` no longer resolve (product EOL); replaced with the repo links. `memoriq.ai` and `orchestraml.com` are noted in their entries as findings.

## Coordinator notes

- `memoriq.md` `stack` changed to `[typescript]` (Vite web app). `cloudskill.md` and `empromptu-ai.md` keep pre-existing `stack: [python]`, and `seaticket.md` keeps `[python]`; the language/stack for these hosted products was not verifiable from the public pages.
- `flowise.md` and `google-vertex-ai.md` descriptions were kept under the 160-character schema limit; `enrichment_notes` are all ≤400 characters.
- No generators, validators, tests, or git commands were run.
