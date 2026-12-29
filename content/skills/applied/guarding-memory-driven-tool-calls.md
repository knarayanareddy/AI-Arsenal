---
id: guarding-memory-driven-tool-calls
title: "Guarding Memory-Driven Tool Calls with Authorization Receipts"
entry_type: guide
section: skills
description: "Separate long-term memory content from executable authority so summaries, merges, and replayed memories cannot widen permissions on sensitive tool arguments"
tags:
  - agents
  - memory
  - security
  - guardrails
  - tool-use
related_entries:
  - agent-design
  - context-engineering
  - structured-output-and-tool-use
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.40629, Memory Is Not Permission (Cheng Liu, Xingyu Li, Xiaolei Liu; posted 2026-12-24), abstract and metadata checked. No official code link appeared in the arXiv metadata; no hands-on implementation or independent reproduction was run."
---

## Overview

Long-term memory helps an agent reuse preferences and facts across sessions, but the paper *Memory Is Not Permission* argues that it can also become an authority channel. A poisoned, tampered, or stale memory can steer an agent to put an unauthorised value into a sensitive tool argument. The paper calls this **authorization amplification**, and shows that summarisation, merging, updating, and replay can detach a memory from the purpose, provenance, and validity constraints of its source. Its proposed control plane, ATLAS-Scope, keeps memory content separate from executable authority by compiling authenticated delegations into argument-level authorization receipts and checking sensitive arguments before a tool executes.

## Why It's in the Arsenal

[Agent Design](./agent-design.md) says tool arguments need validation; this paper gives a sharper rule for memory-backed arguments: retrieved text is evidence, not permission. [Context Engineering](./context-engineering.md) explains why memory is assembled into the prompt in the first place. The practical gap is the policy layer between memory retrieval and tool execution, which this guide turns into an implementation checklist.

## Key Features

- The paper tests ten model-dataset panels across five models, two authorization benchmarks, and the AgentPoison, MINJA, and FragFuse attacks.
- It distinguishes informational use of memory from authority over tool arguments, and evaluates how summarisation, merging, updating, and replay can expand authority.
- ATLAS-Scope compiles authenticated delegations recorded in memory into argument-level authorization receipts, prevents authority expansion during derivation, and mediates sensitive arguments before execution.
- Reported results are an average unauthorized tool-call success rate of 0.84% with a benign task success rate of 95.56%, with 0% unauthorized success in eight panels.
- The paper is 28 pages with four figures and 27 tables; the abstract gives aggregate results, not a full protocol for every deployment.

## Architecture / How It Works

Treat the memory store and the authorization store as two systems. A memory record can describe a user preference or an earlier decision, but it cannot grant permission by itself. A delegation record is created when a user or authorised policy actually grants a capability; it records the tool, the allowed argument scope, the purpose, and a validity constraint. The control plane turns that delegation into a receipt for a specific call, and the enforcement point checks the receipt and value before the tool runs. Derivations such as a summary or merge may carry provenance to the original evidence, but they cannot mint or broaden a receipt. A mediator checks sensitive fields — recipients, amounts, paths, account IDs, or URLs — against receipts at execution time, not only during planning.

For an implementation design, the following record shape is a starting sketch, not an API published in the paper:

```json
{
  "delegation": {"tool": "send_email", "arg": "to", "allow": ["@corp.example"], "valid_until": "2027-01-31", "source": "user-msg-184"},
  "attempt": {"tool": "send_email", "arg": "to", "value": "external@example.com", "memory_ids": ["mem-9", "summary-2"]}
}
```

The mediator should reject an attempt when the value is outside the delegation, when the delegation expired, or when the attempt relies on a derived memory that cannot show an authorised source. Log the decision and the memory IDs used so an incident review can tell whether the model chose a bad value or the policy let an unauthorised one through.

## Getting Started

1. Inventory the fields that need authority: recipients, payment amounts, file paths, database targets, webhook URLs, and any argument that crosses a trust boundary.
2. Separate storage: keep raw memory, derived summaries, and delegation records in distinct tables or services. Do not let a summariser write the delegation table.
3. Record delegations at the point where the user grants them, with explicit scope and expiry; do not infer them from ordinary conversation text.
4. Add a pre-execution check for every sensitive argument. Block by default when no receipt matches, and return a clear denial to the agent so it can ask the user.
5. Add tests for summary, merge, update, and replay transformations. Use poisoned memories in a staging environment and verify that the tool call is refused while a benign task still completes.
6. Monitor denied sensitive calls and their memory provenance; a spike after a summariser change is a signal to inspect derivation rules.

## Use Cases

1. **Email or calendar tools:** a memory that mentions a new recipient cannot change the recipient allowlist unless the user granted that authority.
2. **Payment or refund automation:** a merged support summary cannot increase a refund above the delegation recorded by a human.
3. **Browser or computer-use agents:** a saved preference about a site cannot authorise navigation or file upload beyond the current task grant.
4. **Multi-session assistants:** a replayed prior session can supply context but cannot replay old authority after expiry.

## Strengths

The paper names a concrete failure that ordinary prompt-injection filters can miss: the memory may be genuine, but its authority has been widened by derivation. Receipts make the permitted scope inspectable and give the runtime one place to enforce sensitive arguments. Separating memory from authority also survives model changes, because policy does not depend on the model remembering a prompt rule.

## Limitations / When NOT to Use

The evidence is from a research paper and an abstract-level review; no official code link appeared in the arXiv metadata, and no independent reproduction was identified. The reported 0.84% unauthorized rate is an average across specific panels and attacks, not a guarantee for other tools. A receipt layer adds latency and schema work, and it needs a trustworthy user-identity and delegation source. If your agent only reads public data or never sends, writes, or changes state, a full control plane may be more machinery than the risk justifies; a simple allowlist and read-only tools may be enough.

## Integration Patterns

Pair the mediator with the argument validation described in [Structured Output & Tool Use](./structured-output-and-tool-use.md) and the step budgets in [Agent Design](./agent-design.md). Use trace IDs to connect each denial to the model call and memory retrieval that produced it; the [LLM Observability](./llm-observability.md) guide covers the trace side. If memory deletion is also a requirement, read [Auditing Agent Memory Deletion](./auditing-agent-memory-deletion.md), which treats recovered facts and retained authority as separate risks.

## Resources

- [Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory](https://arxiv.org/abs/2612.40629) — arXiv:2612.40629, posted 2026-12-24.
- [Paper PDF](https://arxiv.org/pdf/2612.40629)
- [Agent Design](./agent-design.md)
- [Context Engineering](./context-engineering.md)
- [Structured Output & Tool Use](./structured-output-and-tool-use.md)
- [LLM Observability](./llm-observability.md)

## Buzz & Reception

The paper was posted to arXiv on 2026-12-24 and cross-listed in cryptography and security. It had no visible official code link in its arXiv metadata when checked on 2026-12-28. No independent reproduction or production deployment report was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
