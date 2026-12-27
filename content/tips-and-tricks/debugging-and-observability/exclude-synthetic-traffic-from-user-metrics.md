---
id: exclude-synthetic-traffic-from-user-metrics
title: "Separate Synthetic, Canary, and Eval Traffic From User-Facing Metrics"
category: "production-gotchas"
tags:
  - observability
  - monitoring
  - evaluation
difficulty: "beginner"
impact: "medium"
time_to_implement: "45 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
  - evaluation-pipelines
gotchas:
  - "Leaving the traffic-class attribute unset defaults to mixing test calls with users; require an explicit value and audit the unknown bucket."
  - "Trusting an arbitrary client-supplied header lets external traffic mark itself as an internal eval or bypass user-error SLOs; derive class from a trusted gateway rule, credential, or internal job metadata."
metrics: []
source_url: "https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. OpenTelemetry deployment conventions define deployment.environment.name. Google SRE (https://sre.google/static/pdf/SloAdoptionAndUsageInSre.pdf) recommends removing synthetic outlier requests from error-budget data; Honeycomb (https://www.honeycomb.io/blog/load-testing-with-fidelity) tags load-test traffic for SLI exclusion. No hands-on test."
---

## What & Why

Uptime probes, canary runs, load tests, and automated evals often call the same endpoint as users. If they share the same service identity and no traffic-class field, your error rate, token spend per user, and quality dashboards include synthetic calls. One failing eval can page an on-call engineer, and a load test can make unit economics look worse than they are.

## Before / After

**Before:** Every call emits `service.name=assistant`, so the production dashboard counts 600 nightly eval samples as user traffic and mixes their judge failures with user errors.

**After:** Every span carries `traffic.class` as `user`, `canary`, `synthetic`, `eval`, or `loadtest`. User-facing SLIs filter `traffic.class=user`; eval cost and pass rate are reported separately.

## Implementation

Classify traffic at a trusted ingress point and propagate the value into spans and metrics. Use the OpenTelemetry deployment environment to separate environments, and add a traffic-class attribute for workload type.

```python
def classify(request, principal):
    if principal and principal.get("internal_eval_job"):
        return "eval"
    if request.headers.get("x-canary") == "true" and request.client.host in TRUSTED_PROXIES:
        return "canary"
    if request.headers.get("user-agent") == "kube-probe/1.30":
        return "synthetic"
    return "user"

class TrafficMiddleware:
    def __call__(self, request, call_next):
        traffic_class = classify(request, request.state.principal)
        with tracer.start_as_current_span("http.request") as span:
            span.set_attribute("traffic.class", traffic_class)
            span.set_attribute("deployment.environment.name", "production")
            return call_next(request)
```

## Gotchas

- Probes from third-party uptime services need explicit rules; IP allowlists and user-agent strings drift. Update the classifier when a new monitor is added.
- Keep eval traffic in trace storage and cost dashboards, but exclude it from user SLIs and alert routes. Dropping it at capture loses useful regression history.
- A single request can spawn background jobs. Propagate the traffic class through queue payloads so workers do not reset it to `user`.

## When NOT to Apply

- A private internal tool with no external users and no synthetic monitors has no mix to separate.
- Do not build a classifier when your gateway already stamps a trusted caller or workload identity and your dashboards already segment on it.

## Verification

Run one synthetic probe and one eval sample with traffic tagging enabled. Confirm the user-only dashboard count does not increase while the eval and synthetic panels record both calls. Query the unknown or missing traffic-class bucket and confirm it stays empty. Community-reported observability pattern; no production deployment was measured.
