---
id: "agent-skill-storage"
title: "Agent Skill Storage: Prompt Libraries vs Scoped Procedural Memory vs Weight Distillation"
category: "data-strategy"
decision_type: "spectrum"
decision_summary: "Decide where learned agent procedures live: inspectable skill files loaded into context, executable scopes in procedural memory, or harness behavior distilled into model weights."
approaches:
  - name: "Prompt and Skill Libraries"
    description: "Store procedures as readable skill files, prompts, or tool descriptions loaded into context when relevant. Easy to inspect, version, and edit, but skills compete for context and require the model to reconstruct execution details every time."
    when_to_use:
      - "The team needs to review, edit, and roll back procedures by hand."
      - "Skills are mostly instructions or checklists rather than executable workflows with state."
    when_not_to_use:
      - "The skill library grows beyond what can be selected reliably into a limited context window."
      - "A skill depends on facts and applicability conditions that change per user or session."
    tradeoffs:
      cost: "Low: plain Markdown or JSON files in source control, with no training run."
      latency: "Selection and prompt loading add context tokens but no compile or training step."
      accuracy: "Can be strong for stable instructions; the model may misapply a skill when applicability is unstated."
      complexity: "Low: file review and retrieval rules; scaling selection is the hard part."
      flexibility: "High: edit a file and the next run sees the change."
  - name: "Scoped Procedural Memory"
    description: "Store executable skills and workflows in hierarchical scopes with explicit applicability and retention rules. Lambda Meta Genesis separates whether a procedure applies now from whether it should persist across sessions; SkillWeave jointly evolves skills, facts, and applicability from conversational feedback."
    when_to_use:
      - "Procedures are learned from feedback logs and must carry evidence, scope, and when-to-apply conditions."
      - "The agent should reuse workflows without parameter updates and needs to retire or promote them over time."
    when_not_to_use:
      - "You cannot define scope boundaries or validate that a learned procedure is safe to execute."
      - "The workflow is purely factual answer generation with no reusable procedural content."
    tradeoffs:
      cost: "Medium: storage, batch learning or feedback processing, and lifecycle operations."
      latency: "Scope lookup and applicability checks are local; rebuilding indexes adds periodic work."
      accuracy: "Lambda Meta Genesis reports 88.5% on 757 LoCoMo questions and 91.2% on all 500 LongMemEval-S questions; SkillWeave reports gains over memory and skill baselines without numeric scores in its abstract."
      complexity: "High: needs schemas for scope, evidence, applicability, promotion, and retirement."
      data-requirements: "Needs feedback logs or interaction traces and a way to separate missing facts from bad procedures."
  - name: "Weight Distillation or Post-Training"
    description: "Internalize successful trajectories or harness behaviour into model weights. RSI-Galaxy evolves harness modules, generates MCP tool tasks and harness variants, and distils passing traces into a single Qwen3.6-27B agent."
    when_to_use:
      - "The same harness or task distribution repeats at high volume and inference must fit a fixed model."
      - "You can generate or collect verifiable passing trajectories and run supervised fine-tuning."
    when_not_to_use:
      - "Tools, schemas, or policies change frequently and retraining cannot keep up."
      - "You need per-skill auditability or step-level edits without a new model release."
    tradeoffs:
      cost: "High upfront: task generation, filtering, and supervised fine-tuning."
      latency: "No extra retrieval or skill-selection step at inference beyond the model."
      accuracy: "RSI-Galaxy reports gains on MCPMark, AutomationBench, and SkillsBench after harness evolution and internalization; exact tables vary by base model."
      complexity: "Very high: requires data generation, reward or pass filters, training infrastructure, and evaluation."
      flexibility: "Low: changing a procedure can require new fine-tuning data and a new model."
      compute-requirements: "High: supervised fine-tuning and large trajectory collection."
key_factors:
  - "Whether procedures must be audited and edited by a human between runs."
  - "How often skills and applicability conditions change."
  - "The size of the skill library relative to the context window."
  - "Whether you can generate verifiable passing trajectories for distillation."
  - "Need for scope: session, user, task family, or global."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent has a procedure worth reusing"] --> Audit{"Must a human review or edit the procedure before every run?"}
      Audit -->|"Yes, simple checklist"| Prompt["Prompt or skill library entry"]
      Audit -->|"Yes, with scope and evidence"| Scoped["Scoped procedural memory with applicability conditions"]
      Audit -->|"No, stable and high volume"| Volume{"Can you collect verifiable passing trajectories?"}
      Volume -->|"Yes"| Distill["Evolve harness, then distil passing traces into weights"]
      Volume -->|"No"| Scoped
      Prompt --> Review["Review applicability after repeated misuse"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-memory-solution"
  - "choose-agent-framework"
  - "agent-performance-investment"
common_mistakes:
  - "Growing an undifferentiated prompt library until skill selection becomes a second retrieval problem with no scope or applicability fields."
  - "Storing procedures without the evidence or facts that motivated them, so later runs cannot tell why a step worked."
  - "Treating a learned skill as globally applicable; Lambda Meta Genesis separates immediate applicability from long-term retention for a reason."
  - "Distilling traces that are not verifiable; RSI-Galaxy selects passing, efficient trajectories, including hard cases, before supervised fine-tuning."
  - "Choosing weight distillation when tools and policies change weekly, making every change a retraining project."
tags: [agents, memory, planning, tool-use]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

An agent that learns from experience must decide where the lesson lives. Three arXiv papers posted on 2026-12-24 represent three storage tiers: SkillWeave evolves a skill library, an evidence-grounded knowledge base, and applicability conditions from conversational feedback; Lambda Meta Genesis stores executable workflows in hierarchical scopes; RSI-Galaxy evolves agent-harness modules, scales MCP tasks and harness variants, and distils passing traces into model weights. This page is about that storage choice, not about whether the base model is strong enough.

## The Decision

Keep a skill in a prompt or file library while humans still need to read and edit it. Move to scoped procedural memory when skills need evidence, applicability conditions, and promotion or retirement across sessions. Distil into weights only when the workflow is stable, high-volume, and you can verify the trajectories used for training. These tiers can coexist: prompt files can hold the small stable skills, a scoped memory can hold learned procedures, and distillation can be reserved for a narrow, heavily exercised harness.

## Decision Framework

Start with change frequency and auditability. If a procedure changes weekly or a reviewer must inspect each edit, a file-based library is the transparent choice. If the same skill is learned from user feedback and needs to know when it applies, store it with scope and evidence; both SkillWeave and Lambda Meta Genesis use structured stores for this reason. If you choose distillation, check data quality first: RSI-Galaxy filters for passing and efficient trajectories, and its gains depend on the evolved harness and task coverage. Do not treat a fine-tune as a substitute for a missing evaluation harness.

## Approach Deep-Dives

**Prompt and skill libraries.** Readable skill files are the easiest place to start. Their weakness is selection and applicability: a growing library consumes context and a model may invoke a skill outside its intended scope. Add an explicit when-to-use field and a short selection stage before moving to a more complex store. For skills with executable steps, record whether the procedure is a checklist or code; a checklist can remain a file, while a procedure that needs state usually belongs in scoped memory or a compiled specialist.

**Scoped procedural memory.** Lambda Meta Genesis introduces Memory Continuation, which organizes experience in hierarchical scopes and separates immediate applicability from whether a skill should be retained across sessions. It reports 88.5% accuracy on 757 questions from four LoCoMo conversations and 91.2% on all 500 LongMemEval-S questions. Those are memory benchmarks, not broad agent-task results, and the abstract does not list baselines or a base model. SkillWeave addresses a different gap: free-form user feedback lacks a success oracle and mixes missing facts with bad procedures. It jointly updates a skill library, an evidence-grounded knowledge base, and per-skill applicability conditions in batches, reporting gains over up to eight memory and skill-evolution baselines on legal, academic, and open-domain tasks without numeric scores in the abstract. Both support the same architectural point: a skill record needs evidence and scope, not only instructions.

**Weight distillation.** RSI-Galaxy treats the harness as the object to improve: it evolves five modules (prompt, plan, tool, memory, compact) over MCP tool tasks, scales task and harness coverage, and distils passing traces into Qwen3.6-27B. It reports improvements on MCPMark, AutomationBench, and SkillsBench; the exact deltas depend on base model and setting. In the collection phase it reports training-pool coverage rising from 52.4% to 79.5% across harness variants and reaching 65.4% on hard cases with no static pass. Distillation is the right tier only when you can generate and verify those trajectories; otherwise the same effort is better spent on harness evaluation and explicit skills.

## Common Mistakes

- **Storing skills without applicability.** A correct procedure applied to the wrong task is still a failure; record when the skill applies and when it must not be used.
- **Mixing facts and procedures without separation.** SkillWeave separates missing facts from procedural lessons and applicability conditions because a single feedback log contains all three.
- **Treating benchmark accuracy as agent reliability.** Lambda Meta Genesis's LoCoMo and LongMemEval-S results test historical information use, not multi-tool execution.
- **Distilling unverified traces.** A passing-looking trace can teach a shortcut; filter for verified outcomes and efficiency before training.
- **Forgetting retirement.** A skill library without a retirement policy accumulates stale procedures; scopes need promotion and deletion rules just as memory records do.

## When This Guidance Might Be Outdated

This page is marked evolving because skill evolution and harness distillation are early. SkillWeave and RSI-Galaxy are new preprints, and their abstracts omit key numeric tables; Lambda Meta Genesis uses two memory benchmarks. If model providers add native persistent tool-use memory or if agent harnesses standardize skill packages, the boundary between prompt files, procedural memory, and weights may move. Re-check on your own feedback logs and task distribution before committing to a distillation pipeline.

## Related Decisions

- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md) covers factual and episodic memory; this page covers procedures and skills.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) determines whether skills and scoped stores have a runtime hook.
- [Agent Performance Investment: Bigger Base Model vs Harness Engineering vs Domain Post-Training](../model-selection/agent-performance-investment.md) compares harness work with weight training.

## Resources

- [Evolving Agent Expertise from Conversational Feedback](https://arxiv.org/abs/2612.41207) — arXiv:2612.41207, posted 2026-12-24; SkillWeave.
- [Lambda Meta Genesis: A Self-Programming Agent Framework with Scoped Procedural Memory](https://arxiv.org/abs/2612.40671) — arXiv:2612.40671, posted 2026-12-24; Memory Continuation.
- [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](https://arxiv.org/abs/2612.41368) — arXiv:2612.41368, posted 2026-12-24; harness evolution and trajectory distillation.
- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
