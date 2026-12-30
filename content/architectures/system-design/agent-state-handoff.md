---
id: "agent-state-handoff"
title: "Agent State Handoff: Raw Transcript Replay vs Compact Summary vs Compiled Task State"
category: "system-design"
decision_type: "spectrum"
decision_summary: "Decide what passes between agents, sessions, or turns: replay the raw transcript, pass a compact summary or structured trace, or compile the task into a typed state machine that runs without the model in the loop."
approaches:
  - name: "Raw Transcript Replay"
    description: "Send the full conversation, tool calls, and tool results to the next agent or turn. Preserves detail and ordering, but grows context, increases token cost, and carries stale claims and authority-bearing text across boundaries."
    when_to_use:
      - "The receiving agent must audit exact wording, tool output, or user instructions."
      - "The handoff is rare and the transcript is small enough to fit the context window."
    when_not_to_use:
      - "The next agent only needs decisions, constraints, and artifacts rather than the full history."
      - "The transcript contains sensitive data or authorization text that must not be replayed as authority."
    tradeoffs:
      cost: "High: token cost grows with every replay and can exceed the context window on long sessions."
      latency: "High for long transcripts because the receiver re-reads the whole history before acting."
      accuracy: "High fidelity for details, but stale plans and contradictions remain visible to the receiver."
      reliability: "Worst fit for authority: transcript text can be interpreted as permission even after scope or policy changes."
      complexity: "Low upfront; debugging grows as context length and duplicated history expand."
  - name: "Compact Summary or Structured Trace"
    description: "Pass a shorter representation such as a summary, typed handoff payload, or small set of named fields. ELPAC learns human-readable communication protocols that reduce sender output tokens; MAC-Nav shows a five-field trace sharing protocol between two navigation agents."
    when_to_use:
      - "The receiver needs conclusions, open questions, and evidence pointers, not every prior token."
      - "You can define a stable schema for the handoff and validate it before the receiver acts."
    when_not_to_use:
      - "A short summary would drop constraints, obligations, or evidence that the receiver must preserve."
      - "Handoff messages have not been tested for negation, omissions, or stale facts."
    tradeoffs:
      cost: "Medium: a summarization or protocol-learning step, plus schema validation."
      latency: "Lower than raw replay, but summary generation adds a model call unless cached."
      accuracy: "Can improve focus; lossy summaries may omit the exact fact or caveat the receiver needs."
      complexity: "Medium: requires an explicit message schema and periodic refresh policy."
      flexibility: "High across tasks, but message formats can overfit a single benchmark or model."
  - name: "Compiled Task State"
    description: "Use an offline agent to compile a specification into a state module, perception interface, and policy, then run the frozen specialist at execution time. State-Centric Task Compilation separates estimated state, retained memory, and control so the runtime does without per-step coding-agent calls."
    when_to_use:
      - "The same task or task family runs many times and per-step model calls dominate cost or latency."
      - "You can define a state interface and recompile locally when inputs or environments change."
    when_not_to_use:
      - "Each task is one-off and compilation overhead cannot be amortised."
      - "The environment changes so often that every run needs fresh reasoning from a general agent."
    tradeoffs:
      cost: "High upfront compilation cost; low marginal cost per run once the specialist is frozen."
      latency: "Low at runtime: SCTC reports running about 70x faster per Craftax episode than the direct coding agent."
      accuracy: "Comparable mean reward to the direct agent in Craftax in the reported experiment; absolute rates are not in the abstract."
      flexibility: "Lower at runtime: specialists need recompilation or partial updates when specifications shift."
      complexity: "High: needs a compiler pipeline, state interface, and regression suite for compiled artifacts."
key_factors:
  - "How much of the handoff is authority or obligation versus ordinary context."
  - "Handoff frequency and whether compilation or summarisation cost can be amortised."
  - "Whether the receiving agent needs exact evidence, a compact state, or only a final decision."
  - "Sensitivity of transcript data and the cost of carrying stale facts across sessions."
  - "Availability of a typed state schema and a test suite for recompiled artifacts."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["State must cross an agent, turn, or session boundary"] --> Same{"Does the receiver run the same task many times?"}
      Same -->|"Yes, repeated and stable"| Compile["Compile task state with a frozen specialist"]
      Same -->|"No, one-off or changing task"| Audit{"Must the receiver preserve exact wording or authority constraints?"}
      Audit -->|"Yes"| Typed["Typed fragments or proof-carrying handoff, not a plain summary"]
      Audit -->|"No"| Size{"Does the full transcript fit comfortably?"}
      Size -->|"Yes, rare handoff"| Replay["Replay raw transcript with secret redaction"]
      Size -->|"No"| Summary["Compact structured summary with validation"]
      Compile --> Drift["Recompile or partially update when inputs shift"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-context-window-management-strategy"
  - "single-agent-vs-multi-agent"
  - "choose-structured-output-strategy"
common_mistakes:
  - "Summarising away an authorization constraint or revocation epoch; authority belongs in typed fields outside lossy prose."
  - "Passing a full transcript to every subagent, which increases tokens and reintroduces stale plans."
  - "Recompiling a whole specialist when only perception or one input schema changed, instead of using the state interface for localised recompilation."
  - "Treating a compact summary as source-of-truth evidence without links or identifiers back to the original artifacts."
  - "Letting a handoff payload include free-form instructions from another agent as if they carried user authority."
tags: [agents, orchestration, memory, tool-use]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Agent handoffs are usually described as a context-window problem, but they are also an authority and cost problem. Four papers posted on arXiv between 2026-12-23 and 2026-12-24 offer different answers: Authorization-Preserving Context keeps authority and revocation epochs in typed fragments, ELPAC learns shorter inter-agent protocols, MAC-Nav shares a small structured trace, and State-Centric Task Compilation moves the model out of the runtime loop by compiling a specification into a frozen specialist. This decision is about what crosses the boundary, not only how many tokens it contains.

## The Decision

Choose raw replay when fidelity matters more than cost and the handoff is rare. Choose a compact structured handoff when the receiver needs decisions and pointers, not full history. Choose compiled task state when the same task family runs repeatedly and a frozen specialist can replace per-step model calls. Authority-bearing content is the exception: a plain summary or transcript should not be the carrier for permissions, revocation epochs, or obligations, because lossy transformations can detach a request from its original scope.

## Decision Framework

First ask whether the receiver performs a repeated, stable task. If yes and per-step reasoning is expensive, task compilation is worth evaluating; measure compile cost against runtime savings and keep a recompilation path. If the task is one-off or changes constantly, use replay or a compact handoff. Next inspect the content: exact tool evidence, user instructions, or authority constraints mean the handoff needs typed fields and identifiers, not a prose summary alone.

The recent papers provide mechanisms, not a head-to-head benchmark. ELPAC reports a 64% average reduction in output tokens across five communication-intensive tasks and five model configurations, while keeping protocols human-readable. MAC-Nav reports success rising from 73.3% to 90.0% with two agents, but path efficiency fell from 0.733 to 0.282 and steps to success rose from 19.0 to 33.8, so concise handoffs are not free. SCTC reports about 70x faster per-episode runtime on Craftax with mean reward similar to a direct agent.

## Approach Deep-Dives

**Raw transcript replay.** Replay is transparent and easy to debug, which is why it is common in early multi-agent systems. It is also the most expensive and least secure default: the receiving agent must re-read every token, and stale plans or untrusted text can be mistaken for current instructions. Use it when the transcript is short, the handoff is rare, and the receiver must verify exact wording. Redact secrets and separate out authority fields before replay.

**Compact summary or structured trace.** ELPAC learns a communication protocol without updating model weights and jointly optimises sender output length, receiver processing effort, and architecture-specific decoding cost. MAC-Nav demonstrates a hand-written five-field trace for two navigation agents: location, explored area, object, target status, and intent. The navigation result is a warning as much as a win: success improved, but the pair explored 38.3% less overlap while taking more steps and losing path efficiency. Treat every field in the handoff schema as a cost and a possible omission; validate the schema and measure end-task quality, not only token count.

**Compiled task state.** SCTC uses a coding agent offline to compile a task specification into a state and memory module, a visual encoder, and a control policy. At runtime the model is not the controller; it runs the frozen specialist through a fixed interface. In the reported Craftax experiment, a specialist compiled by Astra matched the direct agent's mean reward while running about 70x faster per episode. In object pushing, updating only the visual encoder restored success under visual perturbations. The architecture's benefit depends on amortisation: if the task runs once, the compile cost dominates; if the environment changes continuously, the specialist may drift and need recompilation.

## Common Mistakes

- **Summarising authority.** Turning a permission or scope constraint into a sentence invites loss; keep authority, provenance, and revocation epochs in typed fields that the tool boundary can check.
- **Replaying everything.** Full transcripts grow cost and can carry poisoned or stale text into the next agent; pass only what the receiver needs.
- **Assuming two agents need full chain-of-thought.** MAC-Nav's concise structured messages improved coordination but hurt path efficiency; measure both success and cost.
- **Compiling once and never revalidating.** A specialist's state interface isolates what changed; use localised recompilation when perception or task inputs drift instead of retraining or recompiling the whole system blindly.
- **Conflating communication protocol with memory.** A learned protocol is not a durable memory store; it should not be the only place a constraint or evidence pointer survives.

## When This Guidance Might Be Outdated

This guidance is marked evolving because typed-context protocols, learned agent protocols, and task compilation are all moving targets. If tool-calling protocols standardise signed state fragments, some custom handoff schemas may become simpler. New work on scoped procedural memory and agent harnesses may also change whether compilation should target a policy, a program, or a reusable skill library. The reported gains come from specific benchmarks and models; re-measure token savings, latency, and task quality on your own handoff trace.

## Related Decisions

- [Managing a Growing Context Window](./choose-context-window-management-strategy.md) covers truncation, summarisation, and retrieval offload; this page narrows the choice to what crosses an agent boundary.
- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md) decides whether a handoff is needed at all.
- [Getting Structured Output from LLMs](./choose-structured-output-strategy.md) is the mechanism for enforcing typed handoff payloads.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) determines how state and tool calls are represented.

## Resources

- [Authorization-Preserving Context for AI Agents](https://arxiv.org/abs/2612.40743) — arXiv:2612.40743, posted 2026-12-24; typed fragments and request-complete lifecycle.
- [Learning Efficient Linguistic Protocols for Agent Communication](https://arxiv.org/abs/2612.39676) — arXiv:2612.39676, posted 2026-12-23; ELPAC protocol learning.
- [Coding Agents as Task Compilers: From Specifications to State-Centric Visual Control Specialists](https://arxiv.org/abs/2612.40577) — arXiv:2612.40577, posted 2026-12-24; SCTC.
- [MAC-Nav: Multi-Agent Collaborative Navigation via Text-Based Reasoning Trace Sharing](https://arxiv.org/abs/2612.40565) — arXiv:2612.40565, posted 2026-12-24; structured trace sharing and its efficiency cost.
- [Managing a Growing Context Window](./choose-context-window-management-strategy.md)
- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
