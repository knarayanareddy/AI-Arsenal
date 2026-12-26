---
id: "set-shutdown-timeout-to-drain-streams"
title: "Set a Shutdown Timeout and Grace Period to Drain Streams"
category: "production-gotchas"
tags:
  - "streaming"
  - "kubernetes"
  - "inference"
difficulty: "intermediate"
impact: "high"
time_to_implement: "30 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "kubernetes-serving"
  - "vllm-serving"
gotchas:
  - "The vLLM default shutdown timeout is 0, which aborts in-flight requests immediately; rolling deploys cut active streams unless you set a positive timeout."
  - "Kubernetes' termination grace period includes the preStop hook and shutdown time, so it must be longer than the shutdown timeout plus a buffer, or the pod is killed before draining finishes."
metrics: []
related_tips:
  - "stream-user-facing-responses"
  - "add-provider-timeout-and-retry-policies"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/stable/cli/serve"
enrichment_notes: "Reviewed 2026-12-26. Official: vLLM serve CLI (--shutdown-timeout default 0; >0 waits) and Kubernetes pod termination docs (https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/): 30s default grace, preStop before SIGTERM. Confirms drain tradeoff; no cluster test."
---

## What & Why

When Kubernetes terminates a pod, it removes the pod from endpoints, runs any `preStop` hook, and then sends SIGTERM. vLLM's default `--shutdown-timeout` is 0, which aborts in-flight requests instead of waiting. A rolling update therefore returns errors to clients in the middle of streamed answers. Setting a positive shutdown timeout lets the engine finish active requests, and a matching termination grace period gives it enough time to do so.

## Before / After

**Before:** the deployment has no shutdown settings. A pod with a 90-second streamed answer receives SIGTERM during a rollout; vLLM aborts immediately, the stream ends with an error, and the client retry starts from zero.

**After:** the server uses `--shutdown-timeout 60`; the pod has `terminationGracePeriodSeconds: 90` and a short `preStop` sleep to let endpoint updates propagate. Active streams finish within the drain window; new traffic stops routing to the pod when it becomes unready.

```yaml
containers:
  - name: vllm
    args:
      - --model=/models/qwen3-8b
      - --served-model-name=qwen3-8b-chat
      - --shutdown-timeout=60
    lifecycle:
      preStop:
        exec:
          command: ["sh", "-c", "sleep 10"]
terminationGracePeriodSeconds: 90
```

## Implementation

Set the shutdown timeout to at least the longest expected streaming response plus headroom, and set the pod grace period above that timeout plus the preStop delay and process cleanup. Use a readiness probe so the pod stops receiving new traffic during shutdown; vLLM's Kubernetes guide notes that the listener stops accepting connections when shutdown starts. Verify that the preStop delay lets endpoints stop sending new requests before SIGTERM.

## Gotchas

- The default grace period is 30 seconds, and the countdown includes the preStop hook. A 60-second drain with a 10-second preStop needs at least 70 seconds plus cleanup.
- Requests longer than the shutdown timeout are still aborted after the limit. Set the timeout from your real p99 generation time, and cap `max_tokens` on long routes.
- A liveness probe that restarts the process during shutdown bypasses draining. Keep liveness and readiness on separate endpoints, as the vLLM guide recommends.

## When NOT to Apply

- Short stateless batch jobs where a failed request is retried on another pod at low cost.
- Local or single-process servers without rolling deployments.
- Workers that handle only non-streaming, sub-second requests and already tolerate restarts.

## Verification

Start a streaming request with a response longer than the rollout interval. Trigger a pod deletion or rolling update. Confirm the client receives the complete stream without a connection reset. Measure the gap between SIGTERM and process exit, and check Kubernetes events for SIGKILL or liveness restarts during the drain.
