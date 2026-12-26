---
id: enforce-per-tenant-spend-limits-at-the-gateway
title: "Enforce Per-Tenant Spend Limits at the Model Gateway"
category: "cost-reduction"
tags:
  - llm
  - cloud
  - security
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: "cost-and-performance"
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-tenant-applications
gotchas:
  - "Gateway budgets depend on spend logging and a database. If usage cannot be read, a fail-closed gateway rejects requests; choose fail-closed or fail-open deliberately and alert on budget-read errors."
  - "Concurrent requests can overshoot a cap because spend is checked before each call and reservations may not be a hard ceiling. Treat the limit as a spending guardrail, not an exact stop at the last dollar."
metrics: []
source_url: "https://docs.litellm.ai/docs/proxy/budgets"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: LiteLLM budgets docs describe pre-call checks and 422 budget_exceeded. Independent: Portkey budget/rate-limit docs https://docs.portkey.ai/docs/product/administration/enforce-budget-and-rate-limit confirm per-key USD caps block further usage. No hands-on proxy test."
---

## What & Why

An application-level token budget only helps if every caller uses the same wrapper. A runaway agent, retry loop, or single tenant can consume the shared provider key before the monthly invoice reveals it. A model gateway can issue one virtual key per tenant and refuse budget-enforced requests before they reach the provider. LiteLLM's budget docs describe USD caps at key, team, user, organization, project, customer, and tag scopes, refused by default with HTTP 422 `budget_exceeded`.

## Before / After

**Before:** Every feature and tenant shares one provider key. A single integration bug runs overnight, the aggregate bill spikes, and there is no way to stop one tenant without disabling everyone.

**After:** Each tenant gets a virtual gateway key with `max_budget` and `budget_duration`. When that key's spend reaches the limit, its requests are refused at the gateway before provider inference; other tenants continue normally.

## Implementation

Create one key per tenant through the gateway's admin API, record the key hash and owner in your tenant table, and return the raw key once to that tenant's secret store.

```bash
curl -X POST "$LITELLM_BASE_URL/key/generate" \\
  -H "Authorization: Bearer $LITELLM_MASTER_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "team_id": "tenant_acme",
    "max_budget": 250,
    "budget_duration": "1mo",
    "metadata": {"tenant": "acme", "plan": "business"}
  }'

curl "$LITELLM_BASE_URL/key/info" \\
  -H "Authorization: Bearer $TENANT_KEY"
```

Use `info.spend` and `info.budget_reset_at` in the admin UI. Alert when a tenant reaches 80% of its budget so a human can raise the cap before production traffic is refused.

## Gotchas

- A key with no budget inherits looser defaults unless you set default budgets. Audit keys without `max_budget`.
- Budgets rely on gateway price tables. An unpriced or mispriced model can show zero cost and bypass limits; test pricing on new models before rollout.
- Distinguish budget errors (HTTP 422) from provider rate limits and surface them to the tenant as a billing action, not a retryable outage.

## When NOT to Apply

- A single-team internal tool with one key and no external tenants gets little from per-tenant virtual keys; a single proxy or project budget is enough.
- If your gateway cannot see provider usage or prices, enforce quotas at the provider account or billing layer instead of trusting an incomplete local counter.

## Verification

Create a test tenant key with a small USD budget, send paid requests until `info.spend` crosses the cap, and confirm the next request fails with the gateway's budget error without reaching the provider. Check that a second tenant key still succeeds, and inspect the configured fail-closed behaviour. Community-reported pattern based on documented gateway budgets; no live billing test was run.
