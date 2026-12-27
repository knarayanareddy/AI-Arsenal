---
id: "scope-prompt-cache-keys-per-tenant"
title: "Scope Prompt Cache Keys per Tenant"
category: "security-best-practices"
tags:
  - "security"
  - "caching"
  - "inference"
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: "inference-and-serving"
effort: "hours"
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "multi-tenant-serving"
  - "vllm-serving"
  - "hosted-llm-apis"
gotchas:
  - "Cache salting reduces hit rate because differently salted requests cannot reuse cached prefix blocks; pick a salt boundary that matches the sharing you actually allow."
  - "For self-hosted vLLM, cache_salt is not an isolation boundary; the vLLM security docs say hard tenant isolation requires separate instances or an authenticated gateway scoping cache identifiers."
metrics: []
related_tips:
  - "enable-prefix-caching-for-shared-system-prompts"
  - "measure-kv-cache-hit-rate"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://developers.openai.com/api/docs/guides/prompt-caching"
enrichment_notes: "Checked OpenAI Prompt caching docs on 2026-12-26: prompt_cache_key separation, cache-hit probing. Corroboration: vLLM Security docs (https://docs.vllm.ai/en/latest/usage/security.html) cover cache_salt and multi-tenant cache caveats. No hands-on test."
---

## What & Why

Prefix caching speeds repeated prompts by reusing the KV cache for a shared prefix. In a multi-tenant service, two customers who send the same system prompt or retrieved document can share that cached prefix. That creates a timing side channel: an attacker who can submit candidate prompts and observe cache hits or TTFT may infer whether another tenant sent matching content. OpenAI's prompt-caching guide describes cache-hit probing and recommends separate `prompt_cache_key` values per customer or user. vLLM's security docs describe `cache_salt` for prefix-cache isolation and warn that salting is not a complete tenant boundary.

## Before / After

**Before:** every request shares the default cache namespace. Tenant A and tenant B send the same 20k-token contract; tenant B's request hits blocks written by A, and a third party can test prefixes to learn about A's cached content.

**After:** the gateway derives a per-tenant cache key or salt and overwrites any client-supplied value. Requests from the same tenant reuse their own prefix; requests from another tenant cannot share those blocks.

```python
# Gateway-side, after authenticating the caller
tenant_id = auth.tenant_id
cache_salt = hmac_sha256(SALT_SECRET, tenant_id)  # stable per tenant
payload["cache_salt"] = cache_salt

# Hosted OpenAI-compatible API
payload["prompt_cache_key"] = f"support:{tenant_id}"
```

## Implementation

Decide the sharing unit first: per user, per tenant, or per group. For self-hosted vLLM, set `cache_salt` on every request, derived from a gateway secret and the tenant ID. For hosted APIs, set `prompt_cache_key` per customer or workspace when you need separate accounting or to prevent cross-user cache probing, and keep it stable within the group. If tenants need hard isolation, run separate engine instances.

## Gotchas

- A gateway that forwards a client-supplied `cache_salt` lets a caller choose another tenant's salt. Strip or overwrite it after authentication.
- Rotating the salt flushes logical cache reuse for that tenant and raises latency until the cache warms again.
- Separate tenants share GPU memory and scheduler capacity even with salting. Salting protects cache reuse, not compute or memory.

## When NOT to Apply

- Single-tenant deployments where every caller belongs to the same trust domain.
- Public, non-sensitive prefixes with no cross-user confidentiality concern.

## Verification

Send the same prefix with two different salts and inspect cached-token counts or usage details; the second tenant should not report a prefix-cache hit from the first. Confirm the gateway rejects or overwrites a client-supplied salt value. Load-test to measure the cache-hit and latency change from salting, and verify that requests from one tenant still reuse that tenant's cached prefix.
