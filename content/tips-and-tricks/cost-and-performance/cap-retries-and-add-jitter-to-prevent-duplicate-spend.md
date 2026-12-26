---
id: cap-retries-and-add-jitter-to-prevent-duplicate-spend
title: "Cap Retries and Respect Retry-After to Avoid Duplicate Spend"
category: "cost-reduction"
tags:
  - inference
  - llm
  - structured-output
difficulty: "beginner"
impact: "medium"
time_to_implement: "20 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
gotchas:
  - "If both the provider SDK and your wrapper retry, attempts multiply. Set `max_retries` in one layer and disable retries in the other."
  - "Retry-After can be seconds or an HTTP date; a parser that only calls float() will crash on the date form and turn a rate limit into an application error."
metrics: []
source_url: "https://platform.openai.com/docs/guides/rate-limits"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI rate-limits guide (https://platform.openai.com/docs/guides/rate-limits) covers backoff, max_retries, Retry-After and x-should-retry. Independent: AWS exponential backoff and jitter analysis https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ confirms jitter reduces synchronized retries. No hands-on test."
---

## What & Why

An uncapped retry loop keeps paying for extra attempts and adds load during a provider rate-limit event. Retrying authentication or validation errors cannot succeed and wastes time; synchronized retries from many workers create another burst. Cap attempts, use exponential backoff with jitter, honor provider retry headers, and stop when the provider says not to retry. OpenAI's rate-limits guide documents exponential backoff, `max_retries`, `Retry-After`, `retry-after-ms`, and `x-should-retry`.

## Before / After

**Before:** A wrapper retries any exception up to 10 times with a fixed one-second sleep. A 401 token error causes ten rejected calls, and a 429 wave retries in lockstep across workers.

**After:** The client uses `max_retries=2`; only retryable errors (429, 5xx, timeouts) retry; waits follow `Retry-After` when present or exponential backoff with jitter; `x-should-retry: false` ends the loop.

## Implementation

Keep one retry layer. If you control the loop, honor provider headers before applying your fallback schedule.

```python
import random, time

def wait_before_retry(resp, attempt, base=1.0, cap=20.0):
    if resp.headers.get("x-should-retry") == "false":
        raise RuntimeError("provider says stop retrying")
    if "retry-after-ms" in resp.headers:
        return float(resp.headers["retry-after-ms"]) / 1000
    if "retry-after" in resp.headers:
        return float(resp.headers["retry-after"])  # parse HTTP-date if needed
    backoff = min(cap, base * (2 ** attempt))
    return backoff * (0.5 + random.random())  # jitter in [0.5, 1.5) of backoff

def call_with_budget(client, payload, max_attempts=3):
    for attempt in range(max_attempts):
        try:
            return client.responses.create(**payload)
        except Exception as exc:
            status = getattr(exc, "status_code", 0)
            if status not in (429, 500, 502, 503, 504) or attempt == max_attempts - 1:
                raise
            time.sleep(wait_before_retry(exc.response, attempt))
```

## Gotchas

- Set an overall deadline for the request as well as an attempt cap; three retries with long waits can exceed the caller timeout.
- Retrying a request that creates a resource needs an idempotency key, or it can duplicate the side effect.
- Log attempt count and error class per request so retry spend is visible in the cost dashboard.

## When NOT to Apply

- Provider batch APIs handle asynchronous retries on their side; adding client retries around a batch submission duplicates jobs.
- Non-idempotent workflows without deduplication should surface failures or use a durable workflow engine instead of blind retries.

## Verification

Mock a 429 with `Retry-After: 3`, then a 400, and confirm the wrapper waits for the 429, succeeds after one retry, and does not retry the 400. Check traces or logs show one attempt for the 400 and two for the 429. Community-reported pattern based on provider rate-limit guidance; no live rate-limit test was run.
