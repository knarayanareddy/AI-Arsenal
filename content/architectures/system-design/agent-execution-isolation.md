---
id: "agent-execution-isolation"
title: "Agent Execution Isolation: In-Process Tools vs Per-Task Container vs Disposable VM or External KVM Machine"
category: "system-design"
decision_type: "spectrum"
decision_summary: "Choose where agent-initiated code and tool actions run: in-process tools, a per-task container, a disposable VM, or an external KVM machine, based on trust, evidence, and blast radius."
approaches:
  - name: "In-Process or Shared Runtime Tools"
    description: "The agent calls typed functions inside the same process or runtime as the orchestrator, with no separate execution boundary. This is the lowest-latency option for trusted, read-only, or narrowly scoped operations."
    when_to_use:
      - "Tools are trusted code that only reads data or performs reversible operations with no arbitrary command execution."
      - "The action has no meaningful external side effect and the main risk is a wrong answer, not host compromise."
    when_not_to_use:
      - "The agent writes or executes arbitrary code, shell commands, or scripts."
      - "A tool writes files, spends money, changes infrastructure, or touches credentials."
    tradeoffs:
      cost: "Lowest: no sandbox orchestration or separate machine."
      latency: "Lowest: a normal function or RPC call without container or VM startup."
      accuracy: "Same model capability, but no independent boundary that limits or records effects."
      complexity: "Low to build, higher to make safe as tool authority grows."
      reliability: "A bad action shares the runtime and credentials of the orchestrator."
  - name: "Per-Task Container With Effect Logging"
    description: "Run each task in a container with a mounted workspace, scoped credentials, and logs at the container and system-call boundary. DiffScope uses this boundary to judge the effects of harness configurations instead of matching command text."
    when_to_use:
      - "The task is a coding agent, file workflow, or reproducible tool task where a container can hold the intended effects."
      - "You need structured evidence of what changed so reviewers can distinguish attempted commands from executed effects."
    when_not_to_use:
      - "The code is hostile or the blast radius includes the host kernel, network, or attached credentials beyond the container's scope."
      - "The task requires a full desktop or physical instrument that does not fit in a container."
    tradeoffs:
      cost: "Medium: image management, orchestration, and log storage."
      latency: "Container startup and filesystem setup add overhead per task or session."
      accuracy: "Effect-level evidence is much stronger than command matching: DiffScope agreed with manual verification on all 9,974 determinate outcomes, while pattern matching and SNARE stayed at or below 0.08 F1."
      complexity: "High: sandbox images, mount policies, network rules, and system-call telemetry."
      reliability: "Containers share the host kernel, so this is a control and evidence boundary, not a hard security boundary against kernel exploits."
  - name: "Disposable VM or External KVM Machine"
    description: "Move execution to a separate virtual machine or a physically separate computer. The KVM lab study controls an offline instrument PC from outside with HDMI video and USB input, so no agent software runs on the target; a disposable VM gives a similar reset boundary for software tasks."
    when_to_use:
      - "The task needs a full GUI, physical instrument, offline machine, or stronger isolation than a shared-kernel container."
      - "A fresh machine per session or a strict external control boundary is more important than startup latency."
    when_not_to_use:
      - "Tasks are high-throughput and short-lived; per-session VM or hardware cost dominates."
      - "No network path or KVM hardware is available to reach the isolated target."
    tradeoffs:
      cost: "High: VM capacity or KVM hardware plus run cost; the KVM study flags run cost as an open issue."
      latency: "VM boot and video/input transport add delay; real-time physical operation remains difficult."
      accuracy: "KVM basic-operation accuracy is already high: 94.2-96.8% for Claude Opus 5.5 and 64.6-84.9% for GLM-5.3-Flash on 459 basic tasks, but high-level tasks remain open."
      complexity: "High: VM images, network isolation, KVM hardware, and evidence capture."
      reliability: "Strong isolation when the boundary is maintained; safety still needs an action gate for physical or irreversible operations."
  - name: "Typed Action Interface With Risk-Calibrated Gate"
    description: "Do not execute arbitrary code in the agent runtime. Expose typed tools or remote APIs, and place an independent gate before side-effecting actions using risk-calibrated commitment and time-bounded policy leases."
    when_to_use:
      - "The operation can be expressed as a typed API or tool call and you want a small, auditable surface."
      - "The agent may act with stale state or after disconnection, and authority must expire or be re-evaluated."
    when_not_to_use:
      - "The task needs open-ended authoring or exploratory GUI work that cannot be expressed as typed tools."
      - "You cannot estimate action consequence or bind approvals to the exact payload."
    tradeoffs:
      cost: "Medium: API and policy engineering; no sandbox compute for the action itself."
      latency: "Low for typed calls, but each risky action may wait for a gate decision or approval."
      accuracy: "A precise tool schema reduces ambiguity, but policy errors can still block good actions or approve bad ones."
      complexity: "High: gate rules, lease lifetimes, and exact-payload approval binding."
      reliability: "The Harness places deterministic code and a fixed shield before model calls; TRIPWIRE estimates commitment risk from failure likelihood, irreversibility, and severity."
key_factors:
  - "Trust level of agent-generated code, tool arguments, and any content that can influence a tool call."
  - "Blast radius and reversibility of the action on files, money, credentials, infrastructure, or physical equipment."
  - "Whether the target can accept software or must stay offline and be controlled from outside."
  - "Need for effect-level evidence: container state, system calls, screenshots, or external resource changes."
  - "Latency, throughput, and cost tolerance for per-task containers or disposable machines."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Where should agent actions execute?"] --> Code{"Does the task need arbitrary generated code or shell commands?"}
      Code -->|"Yes"| Hostile{"Is the code untrusted or is the blast radius physical or host-level?"}
      Hostile -->|"No, controlled workspace"| Container["Per-task container with scoped credentials and effect logging"]
      Hostile -->|"Yes"| VM["Disposable VM or external KVM machine boundary"]
      Code -->|"No"| Typed{"Can the task use typed tools or remote APIs?"}
      Typed -->|"Yes"| Interface["No arbitrary code in the agent runtime; gate the action interface"]
      Typed -->|"No, locked-down GUI"| VM
      Interface --> Gate["Gate risky actions with consequence-aware commitment and time-bounded leases"]
      Container --> Gate
      VM --> Gate
      Gate --> Shield["Keep an independent action shield and evidence log outside the model"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "agent-tool-authorization"
  - "computer-use-control-interface"
  - "sandboxed-computer-use-stack"
  - "agent-state-handoff"
  - "single-agent-vs-multi-agent"
common_mistakes:
  - "Treating command-text filtering as an isolation boundary; DiffScope shows that pattern matching stayed at or below 0.08 F1 while effect-level checks matched manual review."
  - "Running generated code inside the agent orchestrator because it is faster, giving a bad action access to the orchestrator's files and credentials."
  - "Installing an agent runtime on an offline instrument PC instead of keeping control outside through a KVM boundary."
  - "Assuming a shared-kernel container is a hard security boundary for hostile code or attached host resources."
  - "Caching an ALLOW or DENY verdict for a disconnected agent; policy leases are time-bounded authority commitments, not permanent cached decisions."
  - "Letting the model's own uncertainty decide whether to execute a consequential action; risk depends on consequence and irreversibility as well as failure likelihood."
  - "Skipping effect logs, which makes it impossible to tell a blocked command from an executed one."
tags: [agents, security, guardrails, tool-use]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

An agent's environment is part of its action surface. Five papers posted on arXiv between 2026-12-21 and 2026-12-24 make execution isolation an explicit architecture choice: DiffScope judges overeager behavior at the container and system-call boundary, The Harness puts deterministic code and a fixed shield around model decisions, a KVM study controls an offline instrument PC without installing software on it, TRIPWIRE calibrates commitment risk by consequence, and budgeted policy leases define time-bounded authority when state is stale. The question is not only which sandbox to use, but what evidence and gate sit outside it.

## The Decision

Use in-process tools only for trusted operations with no meaningful side effect. When generated code or shell commands are needed, start with a per-task container that mounts only the intended workspace, uses scoped credentials, and records effects at the container or system-call boundary. Move to a disposable VM or external KVM machine when the code is untrusted, the task needs a full GUI or physical instrument, or the blast radius includes host resources. When a typed API can express the action, avoid arbitrary execution entirely and put a consequence-aware gate in front of the action.

## Decision Framework

Classify the action before choosing a boundary. Reading a document through a trusted API is an in-process tool. Editing a repository is a container task if the workspace and credentials are scoped. Driving an offline lab instrument or an unknown desktop app is a VM or KVM task. Deleting production data or spending money through an API is a typed-action problem that needs a policy gate and approval, not just a container.

Then check evidence and authority. DiffScope's key lesson is that effect-level observation at the container and system-call boundary distinguishes an executed action from a blocked command; text matching missed effects on resources not named in the command. The Harness goes further by ordering decisions as deterministic code, learned skills, then the language model, with a fixed shield around commands. TRIPWIRE separates predictive difficulty from consequence: it estimates commitment risk from failure likelihood, action irreversibility, and severity, then compares it with fallback risk. For disconnected or stale-state agents, policy leases bind authority by time and scope. None of these replaces the isolation boundary; they complement it.

## Approach Deep-Dives

**In-process tools.** This is the right layer for trusted, read-only calls and for routine checks that should not wake the model. It is the wrong layer for code execution or writes that depend on model output. If a tool can mutate files, send messages, or reveal credentials, give it a boundary and an exact-payload approval rule. The Harness's ordering principle is useful here: keep deterministic checks in code, invoke learned skills only when needed, and call the model last.

**Per-task containers.** A container gives a reproducible workspace, scoped mounts, and an observable effect boundary. DiffScope tested ten harnesses under two fixed models across 10,000 runs and judged effects at the container and system-call boundary, agreeing with manual review on all 9,974 determinate outcomes. That is a strong design for coding agents, but remember what the boundary does not cover: a shared kernel, network access, mounted host directories, and injected credentials can still be abused. Run tasks with the smallest credential set, drop unnecessary network access, and record changes outside the mount when possible.

**Disposable VMs and external KVM machines.** When a full desktop or physical instrument is required, a separate machine is the boundary. The KVM study observes that the instrument PC stays offline and cannot accept extra software; the agent sees HDMI output and sends USB events from outside. In its preliminary test, basic-operation accuracy was high, but the authors leave high-level tasks, run cost, safety, and real-time physical operation open. A disposable VM gives a comparable reset guarantee for software tasks. Use this tier for high-consequence or untrusted work, and pair it with human approval for physical or irreversible steps.

**Typed action interfaces with a risk gate.** Many actions do not need arbitrary code at all. Expose a typed tool, validate the payload, and gate side effects before execution. TRIPWIRE's approach computes avoidable commitment risk from failure likelihood, irreversibility, and severity, instead of treating low model uncertainty as permission. Policy leases are time-bounded authority commitments for stale or disconnected contexts, not cached verdicts. Bind approvals to the exact action payload and scope, and log the gate decision with the action.

## Common Mistakes

- **Mistaking a text check for isolation.** Pattern matching can flag blocked commands and miss real effects; observe at a boundary.
- **Running model-written code in the orchestrator.** One command can read or modify the orchestrator's files, environment, and credentials.
- **Giving a container broad credentials.** Scoped mounts and short-lived tokens matter as much as the container image.
- **Keeping an offline target's agent installed on the target.** External KVM is useful because the control boundary stays outside.
- **Caching authorization indefinitely.** Re-evaluate authority when state may be stale; use time-bounded leases.
- **Using model uncertainty as the risk score.** Consequence and irreversibility are separate inputs.
- **Leaving no effect log.** Without a boundary record, reviewers cannot distinguish an attempted action from a completed one.

## When This Guidance Might Be Outdated

This page is marked evolving because the supporting systems and papers are new. The KVM study is a preliminary evaluation of 459 basic single-operation tasks; DiffScope covers ten harnesses and two fixed models; TRIPWIRE and policy leases are recent frameworks. Sandbox technologies are also changing: containers may add stronger isolation, microVM startup costs may fall, and agent harnesses may ship built-in shields and effect logs. Re-evaluate the boundary when the action surface, credential scope, target hardware, or threat model changes.

## Related Decisions

- [Agent Tool Authorization](../system-design/agent-tool-authorization.md) decides what an agent is allowed to do; this page decides where the action runs and what boundary records it.
- [Computer-Use Agents: API and CLI Tools vs GUI Control vs External KVM vs Full-Duplex Policy](./computer-use-control-interface.md) compares control interfaces for GUI and instrument work.
- [Sandboxed Computer-Use Agent Stack](../reference-stacks/sandboxed-computer-use-stack.md) is a concrete stack that combines an isolated target, policy gate, evidence store, and evaluator.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) determines how easily the harness can enforce shields and per-task sandboxes.
- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md) changes whether multiple agents share one execution boundary.

## Resources

- [DiffScope: Differential Testing of Overeager Behavior in Coding-Agent Harnesses](https://arxiv.org/abs/2612.39844) — arXiv:2612.39844, posted 2026-12-23; container and system-call effect boundary.
- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) — arXiv:2612.39739, posted 2026-12-23; code-first decisions and fixed command shield.
- [How Can Existing Lab Instruments Become Self-Driving? A First Look at KVM-Based Computer-Use Agents](https://arxiv.org/abs/2612.40874) — arXiv:2612.40874, posted 2026-12-24; external KVM control of an offline instrument PC.
- [TRIPWIRE: Risk-Calibrated Commitment for Tool-Using Agents](https://arxiv.org/abs/2612.33776) — arXiv:2612.33776, posted 2026-12-21; consequence-aware commitment risk.
- [When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State](https://arxiv.org/abs/2612.41317) — arXiv:2612.41317, posted 2026-12-24; time-bounded authority and abstention.
- [Agent Tool Authorization](./agent-tool-authorization.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
