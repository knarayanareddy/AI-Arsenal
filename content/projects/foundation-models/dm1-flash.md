---
id: dm1-flash
name: "DM1-Flash"
version_tracked: "2026-12"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "Dexmal's 5B robot foundation model unifying reasoning and dexterous manipulation with Thinking and Non-Thinking modes"
github_url: "https://github.com/dexmal/opendm"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Dexmal"
tags: [multimodal, vision, reasoning, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 2621
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://www.dexmal.com/blog/dm1-flash"
demo_url: null
paper_url: "https://dexmal.github.io/opendm/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf"
paper_id: null
hf_url: "https://huggingface.co/Dexmal/DM1-Flash"
model_sizes: ["DM1-Flash (5B)"]
supports_quantization: false
supported_formats: ["Safetensors"]
phase: foundation-model
domain: [multimodal, vision, reinforcement-learning, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference, fork-and-adapt]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A 5B vision-language-action robot foundation model that links explicit task reasoning with fast dexterous control through a shared action representation."
best_for:
  - "You are building or evaluating a robot manipulation policy and want an Apache-2.0 5B VLA model with both an explicit Thinking mode and a low-latency Non-Thinking mode."
  - "You need one checkpoint that can map to multiple robot profiles and test zero-shot cross-embodiment transfer across arms and hands."
  - "You want to deploy on a single RTX 4090, H100, or RTX PRO 6000 using the Dexinf server or an experimental vLLM-Omni endpoint."
avoid_if:
  - "You need a hosted robot policy with a service-level agreement; DM1-Flash is distributed as weights and local Docker runtimes."
  - "Your target hardware is an unsupported GPU, RTX 4090 D, H100 PCIe, or H200; the Dexinf profile list does not cover them, and the vLLM-Omni path targets specific Hopper setups."
  - "You expect a general-purpose multimodal assistant or a turnkey safety system; the model outputs robot actions and still requires collision checks, tracking control, and deployment-specific calibration."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: [vllm]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: Hugging Face DM1-Flash card (created 2026-12-25; Apache-2.0; author-reported benchmarks), repo metadata (2,621 stars; pushed 2026-12-28; Apache-2.0; Python), and OpenDM README. Release dated 2026-12-28 in vendor/release coverage; no robot run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

DM1-Flash is Dexmal's lightweight 5B-parameter robot foundation model, released on the Hugging Face Hub on 2026-12-25 and announced with a technical report and blog on 2026-12-28. It is a vision-language-action model built on Qwen3.5-4B that unifies task reasoning and dexterous manipulation in one policy: it reads text in a scene, plans multistep tasks, executes fine-grained actions, and corrects errors from visual feedback. A shared action representation lets one checkpoint transfer across robot configurations, and the same model offers Thinking and Non-Thinking inference modes.

## Why it's in the Arsenal

DM1-Flash is a strong recent example of the "reason before acting" pattern in robotics: a single policy can expose its reasoning when latency allows and skip it when a control loop needs fast actions. It ships open Apache-2.0 weights, a technical report with real-world and simulated evaluations, a Docker runtime that supports multiple robot profiles, and an experimental vLLM-Omni serving path. Those pieces make it a useful entry for robotics engineers comparing VLA models and for teams studying cross-embodiment transfer, a gap not well covered by general multimodal models in this catalog.

## Architecture

DM1-Flash is built on the Qwen3.5-4B vision-language backbone and adds a shared action representation for robot control. In Thinking mode it returns both a reasoning trace and an action answer; in Non-Thinking mode it generates actions directly for lower latency. The Dexinf runtime auto-selects a GPU profile for RTX 4090, H100 80GB HBM3, or RTX PRO 6000 Blackwell, accepts multipart or JSON Base64 image observations, and supports robot profiles including PiperX, ALOHA, ARX5, Franka, YAM, SO-101, and NexArm combinations. Control output can be absolute TCP targets or joint commands with built-in inverse kinematics; a calibration file is required for normalized SO-101 joint input. The vLLM-Omni path is a single-GPU experimental server that exposes an OpenPI WebSocket endpoint for PiperX dual-arm absolute TCP actions (50 x 14) on Hopper-class GPUs.

## Ecosystem Position

DM1-Flash overlaps with earlier VLA models in the same OpenDM repository, such as DM0.5, and compares on its model card with closed and open robot policies including pi0.5, Skydive, and GPT-6.3 Astra. Its boundary is dexterous embodied manipulation rather than general multimodal question answering; unlike a chat VLM, actions must respect robot kinematics and a controller's safety limits. It complements inference runtimes such as [vLLM](../../projects/inference-engines/vllm.md) through the vLLM-Omni deployment, but it is not a replacement for a robot middleware stack or a collision checker. Teams comparing it with DM0.5 or pi0.5 should rerun manipulation trials on their own arms before treating the reported success rates as transferable.

## Getting Started

The model card provides two local paths. The recommended Dexinf server runs from a Docker image and a downloaded checkpoint:

```bash
docker pull dexmal/dexinf:runtime-0.1.0
hf download Dexmal/DM1-Flash --local-dir ./dm1-flash
DM1_FLASH_DIR="$(realpath ./dm1-flash)"

docker run --rm -d --name dexinf-dm1 --gpus 'device=0' \
  -p 127.0.0.1:8000:8000 \
  --mount type=bind,src="$DM1_FLASH_DIR",dst=/models/dm1-flash,readonly \
  dexmal/dexinf:runtime-0.1.0 serve-checkpoint \
  --model /models/dm1-flash --candidate

curl -fsS --retry 45 --retry-all-errors --retry-delay 3 --retry-max-time 150 \
  http://127.0.0.1:8000/ready
```

The client defaults to Non-Thinking mode; add `--mode cot` for Thinking. For a vLLM-Omni server, pull `vllm/vllm-omni:dm1-flash`, mount the checkpoint at `/models/dm1-flash`, and use the OpenPI client. Requirements include Linux x86-64, NVIDIA Container Toolkit, CUDA 12.8 for Dexinf, and about 21 GiB of free host RAM at startup.

## Key Use Cases

1. **Dexterous manipulation research**: evaluate a 5B policy on tabletop or dual-arm tasks in Thinking and Non-Thinking modes.
2. **Cross-embodiment transfer**: run one checkpoint across SO-101, ALOHA, PiperX, Franka, and other supported profiles without fine-tuning to measure real transfer.
3. **Latency-sensitive robot control**: use Non-Thinking mode for faster actions and reserve Thinking mode for multistep planning or error recovery.
4. **OpenPI integration**: connect the vLLM-Omni WebSocket endpoint to a PiperX pipeline for an experimental single-GPU deployment.

## Strengths

- Apache-2.0 weights and code cover both DM1-Flash and its Qwen3.5-4B backbone, which is permissive for commercial work.
- One 5B checkpoint provides both explicit reasoning and direct action modes, plus a shared action space for multiple robots.
- The technical report and model card publish real-world trial counts, per-benchmark results, and hardware requirements in unusual detail.
- Two independent serving routes (Dexinf and vLLM-Omni) reduce lock-in to one runtime.
- The OpenDM repository is active and widely watched, with 2,621 stars and a push on the release date.

## Limitations

The model card's benchmark results are author-reported; no independent reproduction was identified as of 2026-12-28. In real-world zero-shot trials DM1-Flash completed 62.92% of trials in Thinking mode versus 74.16% for GPT-6.3 Astra, although it was faster per success; accuracy is not yet state-of-the-art. Zero-shot transfer to an unseen SO-101 plus NexArm setup reached only 23.08% success, showing that cross-embodiment transfer remains limited. The Dexinf runtime supports specific GPU models and excludes RTX 4090 D, H100 PCIe, and H200, while the vLLM-Omni path is experimental, single-GPU, PiperX-only, and omits collision checking, inverse kinematics, history frames, and batching. Robot deployment also needs calibration, safety limits, and a controller that was not tested for this entry.

## Relation to the Arsenal

DM1-Flash belongs in the foundation-model phase as an open robotics VLA model. Read it beside other multimodal foundation models for shared vision-language components, and use [vLLM](../../projects/inference-engines/vllm.md) as the serving path for the experimental vLLM-Omni deployment. It is most useful to robotics teams evaluating reasoning-plus-action policies, not to teams looking for a general chat model; keep it as a deployment candidate to validate on your own hardware and safety stack.

## Resources

- [OpenDM GitHub repository](https://github.com/dexmal/opendm)
- [DM1-Flash model card](https://huggingface.co/Dexmal/DM1-Flash)
- [Technical report](https://dexmal.github.io/opendm/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf)
- [Dexmal DM1-Flash blog](https://www.dexmal.com/blog/dm1-flash)
- [vLLM-Omni](https://github.com/vllm-project/vllm-omni)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
