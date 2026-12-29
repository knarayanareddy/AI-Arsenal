---
id: openeta-rl
name: OpenETA-RL (η₀-RL)
version_tracked: "2026-12"
artifact_type: framework
category: llms
subcategory: fine-tuning
description: "OpenMOSS framework and RLVR stack for training embodied robot-use agents in simulation with MCP tools and real-robot runtimes"
github_url: "https://github.com/OpenMOSS/OpenETA-RL"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "OpenMOSS"
tags: [llm, fine-tuning, rlhf, vision, multimodal, reasoning, training]
maturity: experimental
cost_model: open-source
github_stars: 26
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://openmoss.ai/OpenETA-RL/"
demo_url: "https://openmoss.ai/OpenETA-RL/"
paper_url: null
paper_id: null
phase: training-and-alignment
domain: [multimodal, vision, reinforcement-learning, reasoning]
relation_to_stack: [build-on-top, deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin, experimental]
ecosystem_role:
  - "Embodied-agent RLVR framework that couples simulation tasks, an MCP robot interface, coding-agent harnesses, and a real-robot control runtime."
best_for:
  - "You research robot-use agents that control physical or simulated embodiments through code tools and need a reproducible RLVR training and evaluation stack."
  - "You want to evaluate multimodal coding agents across multiple harnesses on simulation tasks, then test zero-shot transfer to a physical Franka or dual-arm robot."
  - "You need a concrete example of a Clean MCP interface with observe, controller-switching, execution, and submission tools for embodied agents."
avoid_if:
  - "You only need text-only RL post-training; OpenETA-RL is built around robotics simulators, multimodal observations, and physical control runtimes."
  - "You do not have access to GPU simulation infrastructure or robot hardware for the deployment stages; the repository covers both simulation and real-robot paths."
upstream_dependencies: []
downstream_consumers: []
alternatives: [verl, openrlhf, rllm, openenv]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Repo created 2026-12-25 (26 stars, Apache-2.0, Python); ETA-RL-27B model released 2026-12-26. Read README, technical report link and license on 2026-12-28; 438-task benchmark results are author-reported; no robot run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

OpenETA-RL, branded η₀-RL and published by OpenMOSS, is an open framework and training stack for general robot-use agents. The repository was created on 2026-12-25, and the ETA-RL-27B model was released on 2026-12-26. OpenETA-RL trains a multimodal agent from Qwen3.8-27B using simulation reinforcement learning with verifiable rewards and zero human demonstrations. It combines a transparent robotics environment, a Clean MCP interface, five open-source coding-agent harnesses, trajectory auditing, and a real-robot control runtime.

## Why it's in the Arsenal

Most embodied-agent work trains specialist policies on robot demonstrations, while most LLM agent work trains on text or software tools. OpenETA-RL is a recent, open attempt to connect those worlds: the agent writes code, calls simulated robot tools through MCP, observes multimodal results, and receives deterministic verification signals from the environment. The same repository includes evaluation across unseen simulation benchmarks and a runtime for zero-shot transfer to a Franka Research 3 arm and a dual-arm PiPER platform, giving the catalog a concrete reference for embodied RLVR rather than a text-only training recipe.

## Architecture

Each episode runs in a kernel-isolated workspace using Landlock LSM and `setpriv` UID isolation, connected to a lightweight Clean MCP interface with `observe`, `set_controller`, `execute`, and `submit` tools. The simulation stack exposes robot specifications, URDF and MJCF models, sensor logs, a `robot_sdk`, and switchable low-level controllers including OSC, `joint_pd`, Cartesian impedance, and custom high-rate control laws. Privileged simulator ground truth stays hidden while five coding harnesses (`pi`, `codex`, `kimi_code`, `opencode`, and `deepseek_harness`) operate the agent loop. The RLVR core is implemented in pure PyTorch with FSDP2 and safetensors and is published as installable extras for evaluation, simulation, and training. The real-robot stack mirrors the same MCP and SDK contract on a Franka Research 3 with a Robotiq 2F-85 gripper and three ZED RGB-D cameras at 1 kHz control, plus a PC2 MCP server and runner for another host.

## Ecosystem Position

OpenETA-RL overlaps with [verl](./verl.md), [OpenRLHF](./openrlhf.md), and [rLLM](./rllm.md) on RL post-training infrastructure, but its boundary is embodied evaluation and a robotics runtime rather than general text RL. Compared with [OpenEnv](./openenv.md), which provides a Gymnasium-style interface for isolated agent environments, OpenETA-RL supplies a complete multi-simulator robotics task suite, MCP control surface, RLVR training core, and physical-robot deployment stack. It is complementary to [Harbor](../benchmarks-and-evals/harbor.md) and other task runners: those organise general task execution, while OpenETA-RL handles multimodal robot observations and physical control.

## Getting Started

```bash
uv venv --python 3.10
source .venv/bin/activate
uv pip install -e ".[eval,sim]"
uv pip install -e ".[train]"

# Check evaluation manifests and installed harnesses
uv run python scripts/eval_control_v1.py preflight

# Evaluate an OpenAI-compatible multimodal endpoint on OOD-72
uv run python scripts/eval_control_v1.py run \
  --suite ood72 --preset default \
  --base-url http://127.0.0.1:8000/v1 --model OpenMOSS-Team/ETA-RL-27B \
  --max-concurrency 4 --output-dir /tmp/eval_ood72
```

For real-robot use, install the `real-nuc` or `real-pc2` extras, copy `configs/pc2.example.json` to `configs/pc2.json`, and follow the hardware-in-the-loop steps in the README.

## Key Use Cases

1. **Embodied RLVR training**: train a multimodal robot-use agent in simulation using deterministic task verifiers and no human demonstration trajectories.
2. **Simulation and real-robot evaluation**: run the same agent across five coding harnesses, then test zero-shot transfer on a physical Franka arm or dual-arm PiPER platform.
3. **MCP tool-interface study**: inspect how `observe`, `set_controller`, `execute`, and `submit` shape agent behaviour in a physical-control domain.
4. **Embodied infrastructure research**: reuse the sandbox, trajectory-auditing, and controller-switching stack when building a custom robot-agent benchmark.

## Strengths

- Connects simulation RLVR, a clean MCP tool layer, multiple coding-agent harnesses, and a real-robot runtime in one open repository.
- Provides a demonstration-free training path and reports results across 438 multi-simulator tasks, unseen simulation benchmarks, and physical robot deployments.
- Uses kernel-level workspace isolation and hides simulator ground truth, which reduces shortcut access during agent training and evaluation.
- Open-source Apache-2.0 code, a technical report, and public model weights make the method inspectable and reusable.

## Limitations

- The repository was created in the final week of December 2026 and has a small public star count; APIs, simulation manifests, and hardware scripts are likely to evolve quickly.
- The reported training and transfer numbers are author-reported; this review did not run simulation training, evaluations, or physical robot tests, and no independent reproduction was identified.
- Real-robot use requires specific hardware and calibration, including a Franka Research 3, Robotiq gripper, multiple ZED cameras, and a separate control PC; simulation runs still require GPU and robotics dependencies.
- Results are tied to the tested Qwen3.8-27B base model, simulation task set, and robot embodiments, and should not be read as general evidence of embodied capability across arbitrary tasks.

## Relation to the Arsenal

OpenETA-RL sits in the training-and-alignment phase beside [verl](./verl.md), [OpenRLHF](./openrlhf.md), and [rLLM](./rllm.md) for RL post-training, and beside [OpenEnv](./openenv.md) for agent-environment interfaces. Use the [Harbor](../benchmarks-and-evals/harbor.md) execution harness for general software tasks, and use OpenETA-RL when the evaluation or training loop must include multimodal robot observations and physical or simulated control.

## Resources

- [GitHub repository](https://github.com/OpenMOSS/OpenETA-RL)
- [Project page and technical report](https://openmoss.ai/OpenETA-RL/)
- [Model weights: ETA-RL-27B](https://huggingface.co/OpenMOSS-Team/ETA-RL-27B)
- [DSpine drafter](https://huggingface.co/OpenMOSS-Team/ETA-RL-27B-DSpine)
- [License](https://github.com/OpenMOSS/OpenETA-RL/blob/main/LICENSE)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
