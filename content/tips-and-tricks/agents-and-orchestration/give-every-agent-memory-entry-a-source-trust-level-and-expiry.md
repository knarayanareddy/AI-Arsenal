---
id: "give-every-agent-memory-entry-a-source-trust-level-and-expiry"
title: "Give Every Agent Memory Entry a Source, Trust Level, and Expiry"
category: "security-best-practices"
tags:
  - agents
  - memory
  - security
  - guardrails
difficulty: "intermediate"
impact: "high"
time_to_implement: "2–3 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "2–3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - long-term-memory
  - agent-memory
  - multi-tenant-agents
gotchas:
  - "Without a source and trust field, a poisoned page read by a browsing agent looks the same as a fact confirmed by an authenticated user, and later prompts keep reusing it"
  - "Using the event timestamp supplied by the source lets an attacker claim a future date and override verified facts under recency rules; store the acceptance time separately"
  - "If an agent's own output is automatically written back to memory, errors and injected instructions reinforce themselves; block automatic re-ingestion of self-generated text"
source_url: https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning
related_tips:
  - scope-agent-threads-and-long-term-memory-to-one-tenant
  - block-ssrf-by-validating-outbound-urls
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: OWASP ASI06 (https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning) calls for provenance, trust, expiry and isolation. Independent: Microsoft Learn memory safety (https://learn.microsoft.com/en-us/security/zero-trust/sfi/manage-agentic-memory-safety) confirms write gating and isolation. No run."
---

## What & Why

Long-term memory turns a single bad observation into a persistent instruction. OWASP's memory-poisoning guidance calls for source attribution, trust scoring, expiry of unverified entries, and isolation between users and domains. Microsoft's guidance likewise labels every entry with source, identity, timestamp, and model version. Store those fields with the text and make the write path enforce them, so a fact from a public web page cannot silently acquire the authority of an authenticated preference.

## Before / After

**Before:**

```python
store.put(ns, key, {"text": extracted_fact})
```

**After:**

```python
now = utcnow()
record = {
    "text": extracted_fact,
    "source": {"kind": "external_tool", "url": page_url, "receipt": receipt_id},
    "source_class": "external_tool",      # user_input | agent_authored | system
    "accepted_at": now.isoformat(),
    "event_time": source_time,            # kept separate from accepted_at
    "trust": "unverified",
    "expires_at": (now + timedelta(days=7)).isoformat(),
    "tenant_id": auth_context.tenant_id,
}
store.put(ns, key, record)
```

## Implementation

Validate candidate memories before persistence. Reject entries that lack a source, come only from agent-authored output, or contain known instruction patterns. Give entries a trust tier (`unverified`, `verified`, `system`) and expire low-trust entries automatically. When memories conflict, keep both records, use acceptance time rather than a source's claimed date, and mark the superseded one invalid instead of overwriting it. Do not re-ingest an agent's own summary as independent evidence.

## Gotchas

- Re-ingesting agent output creates self-reinforcing contamination.
- Expiring silently can remove facts that users still need; emit a notification or re-verify request.
- A source URL is not proof of authority; check the domain and whether the user actually supplied it.
- High-impact actions must never accept a memory value as authorization.

## When NOT to Apply

- Stateless chat with no persistent memory has no memory entries to govern.
- Memory that only mirrors a single authoritative system of record may not need trust tiers, but still needs source and retention metadata.
- Short-lived scratchpads that are discarded at the end of a run do not need expiry policies.

## Verification

Write a candidate memory from an external page and confirm it is stored with `external_tool`, `unverified`, and an expiry. Run the expiry job and assert the entry disappears. Query the store for entries missing a source and expect zero. Inject a conflicting claim with a future event time and confirm the prior verified entry is not overwritten. Audit memory reads for cross-tenant IDs.
