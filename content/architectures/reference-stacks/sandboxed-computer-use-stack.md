---
id: "sandboxed-computer-use-stack"
title: "Sandboxed Computer-Use Agent Stack: Isolated Target, Policy Gate, Evidence Store, and Evaluator"
category: "reference-stacks"
decision_type: "composition"
decision_summary: "A reference stack for agents that operate a desktop or instrument through pixels: isolate the target, gate irreversible actions, record evidence, and evaluate runs against explicit rules."
approaches:
  - name: "Isolated Instrument Stack (IP-KVM + Action Shield)"
    description: "Control an offline instrument PC from outside through IP-KVM: HDMI video in, USB keyboard and mouse out. Add a fixed action shield, recorded screens and actions, manual-generated tasks, and an LLM judge over the recorded run."
    when_to_use:
      - "The target PC must stay offline or cannot accept new software, as with lab instruments and vendor-locked machines."
      - "You need a non-invasive boundary before trusting an agent with physical or high-cost operations."
    when_not_to_use:
      - "The task needs high-level multi-step lab work today; the KVM study reports that high-level tasks, cost, safety, and real-time operation remain open."
      - "A stable API or CLI exists and can complete the operation with less latency and better error reporting."
    tradeoffs:
      cost: "Hardware plus run cost; the KVM study flags run cost as an open issue and does not quantify it in the abstract."
      latency: "Video capture and USB input injection add delay; real-time physical operation remains a challenge."
      accuracy: "A bare model solved 94.2-96.8% of 459 basic single-operation tasks for Claude Opus 5.5 and 64.6-84.9% for GLM-5.3-Flash in three applications."
      reliability: "Strong isolation because the instrument PC stays offline; safety still depends on the action gate and human review."
      complexity: "Medium: KVM hardware, screen and action recording, task generation, and judge calibration."
  - name: "Sandboxed Desktop Automation Stack"
    description: "Run a turn-based computer-use agent in a disposable VM or container with a virtual desktop. Prefer API or CLI tools inside the sandbox, log the container and system-call boundary, and gate irreversible actions with risk-calibrated commitment or a time-bounded policy lease."
    when_to_use:
      - "The target software can run in a disposable VM or container and the task is asynchronous or batch-oriented."
      - "You need auditable action effects and a way to block overeager cleanup, deletion, or out-of-scope writes."
    when_not_to_use:
      - "The user speaks, interrupts, and redirects the agent in real time; turn-based control struggles with pause timing."
      - "The application has no API or automation surface and cannot be copied into a sandbox."
    tradeoffs:
      cost: "Medium: VM or container orchestration plus policy and trace infrastructure."
      latency: "Higher than API tools because each GUI step needs a new observation, though often lower than a live full-duplex model."
      accuracy: "Sensitive to layout changes, scrolling, and widget ambiguity; effect-level checks catch some failures that screenshots miss."
      complexity: "High: environment images, credential injection, action gate, and evidence store."
      reliability: "The sandbox contains side effects; the policy gate bounds the remaining in-sandbox risk."
  - name: "Full-Duplex Assisted Workstation"
    description: "Use a real-time full-duplex multimodal policy that listens, speaks, calls tools, and controls a live desktop on one timeline. DuplexOne trains a 9.5B model with agentic SFT, full-duplex SFT, and online RL on live Ubuntu desktops for interruption handling."
    when_to_use:
      - "A human collaborates with the agent in live speech and may pause, interrupt, or redirect mid-action."
      - "You can evaluate full-duplex interaction and accept a specialised policy in the control loop."
    when_not_to_use:
      - "The workload is batch or asynchronous and does not benefit from continuous speech and interruption handling."
      - "You need transparent per-action debugging with off-the-shelf turn-based tools."
    tradeoffs:
      cost: "High training and inference cost for a 9.5B real-time policy."
      latency: "DuplexOne reports 2.3-3.9x lower completion latency than 12B-19B cascade and foreground-background baselines in its setting."
      accuracy: "Reports 56.1% overall success on DuplexCUA-Ubuntu and 96.7% retention across full-duplex interactions; the benchmark is new."
      complexity: "Very high: multi-phase training, live desktop RL, and interruption-aware evaluation."
      flexibility: "Lower than a prompt-and-tool stack: behaviour is trained into the policy, so new apps need adaptation."
key_factors:
  - "Whether the target machine must remain offline or cannot accept software."
  - "Blast radius and reversibility of actions on physical equipment, files, money, or external accounts."
  - "Whether a human speaks, interrupts, or redirects the agent during execution."
  - "What evidence is available for audit: recorded screens and actions, container state, or system calls."
  - "Hardware budget, run cost, and tolerance for latency in the control loop."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent must control a desktop or instrument"] --> Offline{"Must the target stay offline or refuse new software?"}
      Offline -->|"Yes"| KVM["IP-KVM stack with action shield and recorded evidence"]
      Offline -->|"No"| Tools{"Are stable API or CLI tools available?"}
      Tools -->|"Yes"| Hybrid["Use API/CLI first inside a sandboxed worker; keep GUI as fallback"]
      Tools -->|"No"| Live{"Does a human speak, interrupt, or redirect mid-task?"}
      Live -->|"Yes"| Duplex["Full-duplex assisted workstation with interruption evaluation"]
      Live -->|"No"| Sandbox["Disposable desktop VM/container with policy gate and trace store"]
      KVM --> Approval["Require human approval for irreversible physical actions"]
      Hybrid --> Gate["Gate irreversible actions with risk-calibrated policy"]
      Duplex --> Gate
      Sandbox --> Gate
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "computer-use-control-interface"
  - "agent-tool-authorization"
  - "agent-harness-evaluation"
  - "multi-agent-coordination-topology"
common_mistakes:
  - "Installing an agent runtime on a locked-down or offline instrument PC instead of keeping the control boundary external."
  - "Treating success on basic single-operation tasks as evidence for high-level multi-step work; the KVM study explicitly leaves high-level tasks open."
  - "Gating actions only on model uncertainty; TRIPWIRE separates predictive difficulty from consequence, where failure likelihood is combined with irreversibility and severity."
  - "Giving a disconnected agent cached ALLOW or DENY verdicts; policy leases are time-bounded authority commitments, not cached decisions."
  - "Evaluating only a final screenshot or answer; use recorded actions and screens, container effects, or system-call evidence."
  - "Using a turn-based controller for live conversation with mid-action interruptions, where pause timing and redirection break the turn boundary."
tags: [agents, tool-use, security, vision]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Computer-use agents can operate software that has no API, but the stack around the model decides whether that is safe and measurable. Five papers posted on arXiv between 2026-12-21 and 2026-12-24 supply the pieces: a KVM-based study controls offline lab instruments from outside, DuplexOne trains a real-time full-duplex policy for live speech and desktop control, TRIPWIRE calibrates commitment by consequence, budgeted policy leases define authority when state is stale, and DiffScope tests harness effects at the container and system-call boundary. This reference stack combines an isolated target, a policy gate, an evidence store, and an evaluator.

## The Decision

Choose the stack by target access and interaction mode. When the target must stay offline or cannot accept software, use the external IP-KVM stack with a strict action shield and recorded evidence. When software can run in a sandbox but no API exists, use a disposable desktop VM or container and gate irreversible actions. When a human speaks and interrupts during the task, add a full-duplex policy and evaluate interruption retention. Do not move a locked-down target into the sandbox to make integration easier; that removes the isolation boundary the stack exists to preserve.

## Decision Framework

The first branch is the control boundary: can you add an integration or helper process to the target? If yes, API and CLI tools inside a sandbox are the cheaper base. If no, choose external KVM for offline or vendor-locked machines and a disposable virtual desktop for general software. The second branch is consequence: for any action that changes physical state, spends money, deletes data, or alters an external account, require a policy gate that estimates avoidable commitment risk from failure likelihood, irreversibility, and severity. The third branch is interaction: turn-based control is adequate for asynchronous work, while live speech and mid-task interruptions call for a full-duplex policy or a carefully stateful cascade.

Scope the evidence. The KVM study evaluates 459 basic single-operation tasks in three applications; it reports that basic operation is accurate while high-level tasks, run cost, safety, and live real-time operation remain open. DuplexOne's 96.7% retention is measured on its new 834-episode DuplexCUA-Ubuntu benchmark. These are early results, not universal thresholds.

## Approach Deep-Dives

**Isolated instrument stack.** The agent observes HDMI output and sends USB events; nothing runs on the instrument PC. KVM basic task accuracy was 94.2-96.8% for Claude Opus 5.5 and 64.6-84.9% for GLM-5.3-Flash in the study, with tasks generated from software manuals and an LLM judge reviewing recorded actions and screens. Treat that judge as an evaluated component of the stack: calibrate it against human review, and add an independent action shield because a 94% basic-task score leaves a meaningful error rate on physical equipment.

**Sandboxed desktop stack.** Run each session in a disposable VM or container, inject only scoped credentials, and record the container and system-call boundary. DiffScope shows why text matching is weak for overeager behavior: it agreed with manual verification on all 9,974 determinate outcomes at the effect boundary, while pattern matching stayed at or below 0.08 F1. Pair the sandbox with a policy gate: TRIPWIRE combines predicted failure likelihood with irreversibility and severity to estimate avoidable commitment risk, and policy leases bound authority by time and scope rather than caching a verdict forever.

**Full-duplex assisted workstation.** For a live human collaborator, a turn-based agent may not halt or redirect mid-action. DuplexOne trains a 9.5B model on reasoning-augmented agentic SFT, full-duplex SFT, and online RL on live Ubuntu desktops. It reports 56.1% overall success and 96.7% retention across interruptions on DuplexCUA-Ubuntu, with 2.3-3.9x lower completion latency than larger cascade and foreground-background baselines in its setting. Keep the policy gate outside the model: a fast full-duplex policy still needs an action shield and evidence log.

## Common Mistakes

- **Removing the isolation boundary to simplify integration.** An agent installed on a locked-down instrument PC breaks the external control assumption.
- **Trusting basic-task accuracy for high-level work.** The KVM study explicitly leaves multi-step tasks, safety, and real-time operation open.
- **Using uncertainty as a risk score.** Low model uncertainty does not mean an action is safe; consequence and irreversibility are separate inputs.
- **Caching policy decisions for disconnected agents.** Authority expires; a lease with a time bound and scope is different from a remembered ALLOW.
- **Skipping evidence capture.** A judge or reviewer needs recorded screens, actions, and side effects to find the first failing step.
- **Letting the model self-approve irreversible actions.** Keep approval outside the policy that proposes the action.

## When This Guidance Might Be Outdated

This page is marked evolving because the supporting work is preliminary. The KVM study is a first look at 459 basic operations; DuplexOne's full-duplex desktop benchmark and policy-lease theory are new. Hardware latency, KVM devices, sandbox costs, and trained computer-use policies can change the crossover points. If vendor software adds APIs or official automation interfaces, the external KVM branch becomes smaller. If safety standards begin requiring effect-level logs and action shields, the evidence and gate layers may become standard platform features.

## Related Decisions

- [Computer-Use Agents: API and CLI Tools vs GUI Control vs External KVM vs Full-Duplex Policy](../system-design/computer-use-control-interface.md) compares the control interfaces used by this stack.
- [Agent Tool Authorization](../system-design/agent-tool-authorization.md) covers permission checks across tools; this stack adds the isolated execution target and evidence loop.
- [Agent Harness Evaluation: Model-Only Benchmarks vs Harness Differential Testing vs End-to-End Tasks](../evaluation-strategy/agent-harness-evaluation.md) explains how to test the harness and its effects.
- [Multi-Agent Coordination Topology](../system-design/multi-agent-coordination-topology.md) applies if several agents share one target or evidence store.

## Resources

- [How Can Existing Lab Instruments Become Self-Driving? A First Look at KVM-Based Computer-Use Agents](https://arxiv.org/abs/2612.40874) — arXiv:2612.40874, posted 2026-12-24; KVM control and recorded-evidence evaluation.
- [DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy](https://arxiv.org/abs/2612.40869) — arXiv:2612.40869, posted 2026-12-24; full-duplex desktop control and interruption benchmarks.
- [When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State](https://arxiv.org/abs/2612.41317) — arXiv:2612.41317, posted 2026-12-24; time-bounded authority and safe abstention.
- [TRIPWIRE: Risk-Calibrated Commitment for Tool-Using Agents](https://arxiv.org/abs/2612.33776) — arXiv:2612.33776, posted 2026-12-21; consequence-aware commitment risk.
- [DiffScope: Differential Testing of Overeager Behavior in Coding-Agent Harnesses](https://arxiv.org/abs/2612.39844) — arXiv:2612.39844, posted 2026-12-23; effect-level testing at container and system-call boundaries.
- [Computer-Use Agents: API and CLI Tools vs GUI Control vs External KVM vs Full-Duplex Policy](../system-design/computer-use-control-interface.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
