---
id: "multi-agent-coordination-topology"
title: "Multi-Agent Coordination: Supervisor Tree vs Conflict-Graph Debate vs Shared Claim Tree"
category: "system-design"
decision_type: "fork"
decision_summary: "Once work is split across agents, choose a coordination substrate: a supervisor tree for clear ownership, conflict-graph debate for localized verification, periodic structured trace sharing, or a shared claim tree for long-running work."
approaches:
  - name: "Supervisor Tree"
    description: "A parent agent decomposes the task, assigns subtasks to workers, and merges their results. Ownership and escalation are explicit, but the supervisor becomes a bottleneck and its summary can drop worker evidence or constraints."
    when_to_use:
      - "Subtasks are easy to partition and a single owner should resolve conflicts."
      - "Latency matters more than parallel debate, and workers do not need to challenge each other directly."
    when_not_to_use:
      - "The work is exploratory, open-ended, and requires repeated cross-checking among peers."
      - "The supervisor cannot reliably detect when a worker's claim conflicts with another worker's evidence."
    tradeoffs:
      cost: "Medium: one supervisor call plus worker calls; retries multiply with fan-out."
      latency: "Often lower than debate because workers run in parallel and one merge pass resolves output."
      accuracy: "Bounded by the supervisor's decomposition and merge; conflicts hidden from the supervisor survive."
      reliability: "Single point of failure at the supervisor; a bad merge can erase a correct worker result."
      complexity: "Low to medium: familiar pattern with clear task boundaries."
  - name: "Conflict-Graph Debate"
    description: "Role-specialised agents emit structured claims, a graph-construction agent links conflicting claims, and verification is restricted to conflict-linked components instead of full reasoning trajectories."
    when_to_use:
      - "Agents produce overlapping claims that need adversarial checking, such as multi-step reasoning."
      - "You can parse outputs into structured fields and build an explicit conflict graph."
    when_not_to_use:
      - "Task outputs cannot be decomposed into typed claims or the graph constructor is unreliable."
      - "The task is sequential and one agent already owns the state."
    tradeoffs:
      cost: "High: multiple agents plus graph construction and targeted verification calls."
      latency: "Higher than a single pass because debate and graph construction run before convergence."
      accuracy: "GCL-MAD reports gains across six reasoning benchmarks and two backbones, but the abstract omits benchmark names and effect sizes."
      complexity: "High: requires structured claim extraction, edge rationales, and a graph store."
      interpretability: "High when edges carry rationales; reviewers can inspect why two claims conflict."
  - name: "Shared Claim Tree or Artifact"
    description: "Keep a program-maintained tree of claims or artifacts outside any single model session. Successive agents add, challenge, or close nodes, so partial progress survives context loss and session boundaries."
    when_to_use:
      - "Work spans many sessions or campaigns and partial results must survive agent resets."
      - "The task can be represented as claims, evidence, and open questions with explicit status."
    when_not_to_use:
      - "The task is a single short request with no need to retain progress."
      - "No one can define how claims are validated or retired, so the tree becomes an uncurated log."
    tradeoffs:
      cost: "Medium: durable storage and management logic outside the model; agent calls only on active nodes."
      latency: "Long wall-clock time across campaigns, though individual agent calls stay focused."
      accuracy: "Ramulus reports a claim tree that carried a proof across campaigns; quality depends on claim review discipline."
      scalability: "High for long research lines because state lives outside a finite context window."
      complexity: "High: requires claim schema, lifecycle rules, and a program that owns tree mutations."
  - name: "Periodic Structured Trace Sharing"
    description: "Peers exchange compact, schema-defined messages at a fixed cadence rather than sharing full reasoning text. MAC-Nav uses five fields between two vision-language navigation agents and injects updates every few steps."
    when_to_use:
      - "A small number of peers work in parallel on a shared environment and need awareness of each other's progress."
      - "Message length and sync frequency can be tuned and measured."
    when_not_to_use:
      - "Peers must negotiate deep logical conflicts across many claims; a compact trace may omit the dispute."
      - "Communication overhead threatens a tight step or latency budget."
    tradeoffs:
      cost: "Low to medium: small messages, but they consume context on every sync."
      latency: "Increases steps to completion in the reported navigation study; sync frequency needs tuning."
      accuracy: "MAC-Nav raised success from 73.3% to 90.0% on 13 HM3D scenes with one model while path efficiency dropped."
      reliability: "Depends on parser accuracy and negation handling in extracted trace fields."
      complexity: "Medium: needs a trace parser and coordination schedule."
key_factors:
  - "Task duration across sessions and whether partial results must survive a context reset."
  - "Whether claims can be parsed into typed nodes and checked for conflicts."
  - "Communication and token budget relative to the value of cross-checking."
  - "Need for clear ownership versus adversarial verification."
  - "Measurement of not only success but also path efficiency, steps, and wall-clock cost."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Work is split across multiple agents"] --> Durable{"Must partial results survive sessions or campaigns?"}
      Durable -->|"Yes"| ClaimTree["Shared claim tree or durable artifact outside the model"]
      Durable -->|"No"| Conflict{"Do peers produce overlapping claims that need adversarial checking?"}
      Conflict -->|"Yes"| Graph{"Can claims be structured and conflict edges explained?"}
      Graph -->|"Yes"| Debate["Conflict-graph debate with localized verification"]
      Graph -->|"No"| Supervisor["Supervisor tree with explicit merge review"]
      Conflict -->|"No"| SharedEnv{"Do peers need ongoing awareness of each other in a shared environment?"}
      SharedEnv -->|"Yes"| Trace["Periodic structured trace sharing"]
      SharedEnv -->|"No"| Supervisor
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "single-agent-vs-multi-agent"
  - "multi-agent-system"
  - "choose-agent-framework"
  - "choose-memory-solution"
common_mistakes:
  - "Running full-trajectory debate when only a few claims conflict; GCL-MAD's mechanism is to localize verification to conflict-linked components."
  - "Sharing verbose chain-of-thought between peers; MAC-Nav found concise structured messages better, and ELPAC reports large token reductions from protocol optimisation."
  - "Keeping long-running state only in an agent context window instead of a program-maintained tree, which loses progress when sessions end."
  - "Using a shared claim tree as an unvalidated notebook; claims need status, evidence links, and review rules or the tree becomes stale text."
  - "Comparing topologies by success rate alone; MAC-Nav's path efficiency fell and steps rose even as success improved."
tags: [agents, orchestration, planning, memory]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

The decision to use multiple agents is already covered elsewhere. This page is about the coordination layer after that choice. Four arXiv papers posted between 2026-12-23 and 2026-12-24 provide distinct mechanisms: Ramulus stores research state in a program-maintained claim tree, GCL-MAD uses an epistemic conflict graph to localize multi-agent debate, MAC-Nav shares five-field reasoning traces between two navigation agents, and ELPAC learns efficient agent-to-agent protocols. Each solves a different coordination cost, and each has a measurable failure mode.

## The Decision

Pick the coordination substrate from the shape of the work. A supervisor tree fits bounded subtasks where ownership matters more than peer challenge. Conflict-graph debate fits overlapping, structured claims where full-trajectory rechecking is wasteful. A shared claim tree fits long-lived work that must survive context resets. Periodic structured trace sharing fits a few peers operating in a shared environment. These are not mutually exclusive: a supervisor can own the claim tree, or a debate can exchange compact traces, but one substrate should hold the authoritative state.

## Decision Framework

Start with durability. If progress must survive across sessions, the authoritative state cannot live only in an LLM transcript; use a program-managed claim or artifact tree. Next ask whether peers produce conflicting claims. If yes, parse outputs into typed fields and build conflict edges with rationales, then verify only the conflict-linked components. If peers only need awareness of each other's progress, use a small structured trace at a tested cadence. If neither durability nor cross-checking is needed, a supervisor tree is the simpler and cheaper default.

Interpret recent evidence with its limits. Ramulus reports a claim tree carrying a planar Delaunay proof across two campaigns; that is a single-domain case, not proof for every agent task. GCL-MAD reports gains on six reasoning benchmarks and two backbones, but the abstract gives no numeric scores or benchmark names. MAC-Nav's success gain came with lower path efficiency and more steps. ELPAC reduced output tokens by 64% on average across five tasks and five model configurations while keeping protocols readable.

## Approach Deep-Dives

**Supervisor tree.** A supervisor delegates subtasks, collects results, and resolves disagreements. It is easy to audit because each worker has an owner, but it concentrates failure in the merge step: if a worker found evidence that contradicts the supervisor's plan, the supervisor may drop it. Use explicit conflict reporting and keep worker artifacts addressable so the merge can inspect them rather than trusting a summary.

**Conflict-graph debate.** GCL-MAD turns role-specialised agent outputs into typed nodes and uses a graph-construction agent to propose relationships with rationales. It then finds conflict edges and the components attached to them, and sends only those regions to verification instead of rechecking every reasoning step. The mechanism addresses token waste in full debate and gives reviewers an inspectable conflict structure. Its dependence on the graph constructor is also the risk: a missing edge removes a claim from verification. Keep an independent check on edge coverage and unresolved claims.

**Shared claim tree or artifact.** Ramulus keeps a research line as a tree whose nodes are claims, managed by a conventional program outside the language model. Agent sessions operate on the shared tree across campaigns instead of carrying the entire history forward. The paper reports a proof of the exact planar Delaunay stretch factor and a study of dense retrieval limits. The architecture lesson is that durable state should be an addressable artifact with lifecycle operations, not a conversation. The cost is governance: claims need status, evidence, and retirement rules.

**Periodic structured trace sharing.** MAC-Nav parses a partner's chain-of-thought into five fields and periodically injects the partner's message into each agent's prompt. On 13 HM3D scenes with Qwen2-VL-2B-Instruct, a second agent raised success from 73.3% to 90.0% and cut overlap by 38.3%, but SPL fell from 0.733 to 0.282 and steps to success rose from 19.0 to 33.8. The tradeoff is explicit: communication buys coverage at the cost of efficiency. Tune sync frequency and message length against both success and cost, not success alone.

## Common Mistakes

- **Debating everything.** Full-trajectory debate rechecks claims that nobody disputes; conflict localization focuses verification on the conflicting components.
- **Using rich prose as a protocol.** MAC-Nav reports concise structured messages outperformed verbose ones, and ELPAC shows protocol efficiency includes receiver effort and decoding cost, not just sender tokens.
- **Putting durable state in the prompt.** A claim tree must live outside the model with explicit ownership and lifecycle rules, or every new session starts by reconstructing it.
- **Ignoring efficiency regressions.** MAC-Nav's SPL drop and extra steps show that a coordination topology can improve success while making the system slower and less efficient.
- **Trusting the graph constructor blindly.** A conflict graph is only as complete as its edges; missing conflict edges silently exclude claims from verification.

## When This Guidance Might Be Outdated

This decision is marked evolving because the supporting papers are new and mostly single-domain. GCL-MAD's abstract omits effect sizes and uses two backbones; MAC-Nav tests one model in one simulator; Ramulus demonstrates a claim tree on research proofs. New benchmarks for agent coordination, or standardized shared-memory protocols, may shift the tradeoffs. The claim-tree design also depends on the cost of program-side management and claim review, which current papers do not quantify in production settings.

## Related Decisions

- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md) decides whether to split work.
- [Multi-Agent System Stack vs Single-Agent Loop](../reference-stacks/multi-agent-system.md) gives the full reference stack.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) determines available handoff and graph primitives.
- [Choosing an Agent Memory Architecture](./choose-memory-solution.md) covers long-term memory; a claim tree is durable task state, not a general memory store.

## Resources

- [Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure](https://arxiv.org/abs/2612.41435) — arXiv:2612.41435, posted 2026-12-24; program-maintained claim tree.
- [GCL-MAD: Graph-Guided Conflict Localization for LLM Multi-Agent Debate](https://arxiv.org/abs/2612.41017) — arXiv:2612.41017, posted 2026-12-24; epistemic conflict graph and localized verification.
- [MAC-Nav: Multi-Agent Collaborative Navigation via Text-Based Reasoning Trace Sharing](https://arxiv.org/abs/2612.40565) — arXiv:2612.40565, posted 2026-12-24; structured trace sharing.
- [Learning Efficient Linguistic Protocols for Agent Communication](https://arxiv.org/abs/2612.39676) — arXiv:2612.39676, posted 2026-12-23; ELPAC.
- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md)
- [Multi-Agent System Stack vs Single-Agent Loop](../reference-stacks/multi-agent-system.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
