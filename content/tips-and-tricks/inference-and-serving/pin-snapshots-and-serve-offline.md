---
id: "pin-snapshots-and-serve-offline"
title: "Pin Local Snapshots and Set HF_HUB_OFFLINE=1"
category: "production-gotchas"
tags:
  - "inference"
  - "self-hosted"
  - "local"
difficulty: "beginner"
impact: "medium"
time_to_implement: "20 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "huggingface-models"
  - "air-gapped-serving"
  - "vllm-serving"
gotchas:
  - "HF_HUB_OFFLINE=1 only reads cached files; a missing file raises an error instead of downloading it, so the startup can fail if the snapshot is incomplete."
  - "Offline mode stops Hub HTTP checks but does not pin a revision by itself; use a specific snapshot or revision path so the served weights do not change between hosts."
metrics: []
related_tips:
  - "pin-model-and-runtime-versions"
  - "pin-dependencies-for-inference-images"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/huggingface_hub/package_reference/environment_variables"
enrichment_notes: "Checked 2026-12-26. HF Hub env reference (https://huggingface.co/docs/huggingface_hub/package_reference/environment_variables) confirms cache-only reads. HF download guide (https://huggingface.co/docs/huggingface_hub/guides/download) covers revision pinning. Independent: EPRI (https://aiplaybook.epri.com/implementation/offline-deployment.html) runs air-gapped vLLM offline."
---

## What & Why

Even when a model is already in the local Hugging Face cache, the Hub client can make a network request to check whether a newer version exists. That adds startup latency and creates a failure mode in air-gapped, firewalled, or rate-limited environments. Setting `HF_HUB_OFFLINE=1` makes the Hub client use only cached files and raise an error when a requested file is absent. That makes model fetch an explicit pre-deployment step.

## Before / After

**Before:** a serving pod starts with a warmed cache, but `from_pretrained` still contacts the Hub. A firewall change or slow DNS makes the pod take minutes to start or fail health checks. A cold node silently downloads a new revision during an incident.

**After:** the image or volume contains the full snapshot at a pinned revision. The serving process runs with `HF_HUB_OFFLINE=1` and loads from a local path. Startup makes no Hub requests; a missing file fails fast during deployment instead of pulling weights at request time.

```bash
# Build/prefetch step (online)
hf download Qwen/Qwen3-8B-Instruct --revision <commit-sha> --local-dir /models/qwen3-8b

# Serving step (offline)
HF_HUB_OFFLINE=1 vllm serve /models/qwen3-8b \
  --served-model-name qwen3-8b-chat
```

## Implementation

In CI or the image build, download weights, tokenizer, config, and any custom code at a specific revision. Store them in an image layer or a read-only mounted volume. Set `HF_HUB_OFFLINE=1` in the serving pod and point `--model` at the snapshot directory. Keep a separate online job for updates, with its own cache and rollout step. If you use the default HF cache, pre-populate it and pass the exact revision in code.

## Gotchas

- Calls to `HfApi` methods raise `OfflineModeIsEnabled` when the flag is set; startup scripts should not call Hub APIs to list or verify models.
- Missing tokenizer files, chat templates, or `trust_remote_code` files fail at startup. Snapshot the complete repository, not only the weight files.
- `HF_HUB_OFFLINE=1` does not affect non-Hugging Face downloads, such as some base images or weight mirrors.

## When NOT to Apply

- Local development where automatic latest-revision fetching is the desired workflow.
- Applications that fetch models dynamically per request or use hosted inference APIs rather than local caches.

## Verification

Disable outbound network on a test host or set `HF_HUB_OFFLINE=1` and start the server from the prepared snapshot. Confirm startup logs show no Hub requests and the model answers a request. Then remove one required file from a copy of the snapshot and confirm startup fails clearly, proving the node is not falling back to the network.
