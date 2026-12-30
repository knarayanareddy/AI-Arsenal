---
title: "Agents and Orchestration Tips & Tricks"
section: "tips-and-tricks/agents-and-orchestration"
auto_generated: false
---

# Agents and Orchestration Tips & Tricks

## What belongs here

Interventions for the tool-use, step-loop, permission, and memory-management layer of an agent — step budgets, retry caps, tool allowlisting, human-approval gates, and state checkpointing.

## What does NOT belong here

A tip about which reasoning technique to prompt for (chain-of-thought, few-shot structure) belongs in `prompting/`, not here — this folder is about the agent's execution loop and tool-use safety, not how it reasons. If the intervention takes more than a day to implement (building a full multi-agent orchestration system, designing a new agent-computer interface from scratch), it belongs in `build-examples/` or `architectures/` instead.

## Quick-start: highest impact tips in this phase

- [Require Human Approval Before Irreversible Agent Actions](./require-human-approval-for-irreversible-actions.md) — gate payment/delete/send actions behind a synchronous human check
- [Add A Max Step Budget To Every Agent Loop](./add-a-max-step-budget-to-every-agent.md) — bound runaway agent loops with a hard step ceiling
- [Validate Tool Arguments Before Execution, Not Inside the Tool](./validate-tool-arguments-before-execution.md) — reject malformed tool calls with a structured, retryable error

## Tips in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Agents And Orchestration in This Phase

### Recently Added

- [Keep Authorization Facts in a Ledger Outside Compacted Context](./keep-authorization-facts-in-a-ledger-outside-compacted-context.md)
- [Rate Agent Guidance by Observed Effectiveness, Not Similarity Alone](./rate-agent-guidance-by-observed-effectiveness.md)
- [Run Agent Memory as Executable Procedures Instead of Rereading Prose](./run-agent-memory-as-executable-procedures.md)
- [Run Memory-Free Attempts Before Injecting One Prior Record](./run-memory-free-attempts-before-injecting-a-prior-record.md)
- [Add a Dry-Run Mode to Agent Write Tools](./add-a-dry-run-mode-to-agent-write-tools.md)
- [Cap Parallel Subagent Fan-Out With a Semaphore and Shared Budget](./cap-parallel-subagent-fan-out-with-a-semaphore-and-shared-budget.md)
- [Drop In-Flight Tool Calls When an Agent Run Is Cancelled](./drop-in-flight-tool-calls-when-an-agent-run-is-cancelled.md)
- [Enforce Tool Prerequisites in the Runtime, Not the Prompt](./enforce-tool-prerequisites-in-the-runtime-not-the-prompt.md)
- [Give Every Agent Memory Entry a Source, Trust Level, and Expiry](./give-every-agent-memory-entry-a-source-trust-level-and-expiry.md)
- [Give Subagents a Self-Contained Task Brief, Not the Full Transcript](./give-subagents-a-self-contained-task-brief.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Add a Dry-Run Mode to Agent Write Tools](./add-a-dry-run-mode-to-agent-write-tools.md) — 
- [Add A Max Step Budget To Every Agent Loop](./add-a-max-step-budget-to-every-agent.md) — 
- [Allowlist Tools Per Agent Role](./allowlist-tools-per-agent-role.md) — 
- [Block SSRF by Validating Outbound URLs From Tools](./block-ssrf-by-validating-outbound-urls.md) — 
- [Budget Context Before Adding More Tools to an Agent](./budget-context-before-adding-tools.md) — 
- [Cache Idempotent Tool Results Within an Agent Run](./cache-idempotent-tool-results-within-a-run.md) — 
- [Cap Agent Tool Retries at a Fixed Count Per Tool](./cap-agent-tool-retries.md) — 
- [Cap Parallel Subagent Fan-Out With a Semaphore and Shared Budget](./cap-parallel-subagent-fan-out-with-a-semaphore-and-shared-budget.md) — 
- [Checkpoint Agent State After Each Side-Effecting Tool Call](./checkpoint-agent-state-after-each-tool-call.md) — 
- [Truncate or Summarize Tool Outputs Before They Enter Agent Context](./compact-tool-outputs-before-adding-to-context.md) — 
- [Define Explicit Fallbacks for Tool Failures](./define-fallbacks-for-tool-failures.md) — 
- [Deny Secret Paths and Dangerous Actions in Agent Permissions](./deny-secret-paths-and-dangerous-actions-in-agent-permissions.md) — 
- [Detect and Stop Repeated Identical Tool Calls](./detect-repeated-tool-calls.md) — 
- [Drop In-Flight Tool Calls When an Agent Run Is Cancelled](./drop-in-flight-tool-calls-when-an-agent-run-is-cancelled.md) — 
- [Drop Old Tool Results Before Compacting the Full Transcript](./drop-old-tool-results-before-compaction.md) — 
- [Enforce Agent Tool Policy in the Runtime, Not the Prompt](./enforce-agent-tool-policy-in-the-runtime.md) — 
- [Enforce Tool Prerequisites in the Runtime, Not the Prompt](./enforce-tool-prerequisites-in-the-runtime-not-the-prompt.md) — 
- [Give Every Agent Memory Entry a Source, Trust Level, and Expiry](./give-every-agent-memory-entry-a-source-trust-level-and-expiry.md) — 
- [Give Subagents a Self-Contained Task Brief, Not the Full Transcript](./give-subagents-a-self-contained-task-brief.md) — 
- [Give the Agent a Scratchpad Instead of Carrying Everything in Context](./give-the-agent-a-scratchpad-for-intermediate-results.md) — 
- [Group MCP Tools by Intent, Not API Endpoints](./group-mcp-tools-by-intent-not-endpoint.md) — 
- [Keep a Kill Switch for Risky Agent Tools](./keep-a-kill-switch-for-agent-actions.md) — 
- [Keep Agent Skills Small and Focused, Not Exhaustive](./keep-agent-skills-small-and-focused.md) — 
- [Keep Authorization Facts in a Ledger Outside Compacted Context](./keep-authorization-facts-in-a-ledger-outside-compacted-context.md) — 
- [Log Every Agent State Transition, Not Just Final Output](./log-agent-state-transitions.md) — 
- [Make Agent Success Criteria Machine-Checkable, Not Self-Reported](./make-success-criteria-machine-checkable.md) — 
- [Make Side-Effecting Tools Idempotent So Retries Are Safe](./make-tools-idempotent-so-retries-are-safe.md) — 
- [Pair Every Side-Effecting Tool With a Compensating Action](./pair-every-side-effecting-tool-with-a-compensating-action.md) — 
- [Pin MCP Tool Definitions by Hash and Review Changes](./pin-mcp-tool-definitions-by-hash.md) — 
- [Rate Agent Guidance by Observed Effectiveness, Not Similarity Alone](./rate-agent-guidance-by-observed-effectiveness.md) — 
- [Read a Progress File to Resume Long-Running Agents](./read-progress-file-to-resume-long-running-agents.md) — 
- [Require Approval to Match the Exact Tool Action Payload](./require-approval-to-match-the-exact-tool-action-payload.md) — 
- [Require Human Approval Before Irreversible Agent Actions](./require-human-approval-for-irreversible-actions.md) — 
- [Return Structured Errors From Tools So the Agent Can Recover](./return-structured-errors-from-tools-so-the-agent-can-recover.md) — 
- [Run Agent Memory as Executable Procedures Instead of Rereading Prose](./run-agent-memory-as-executable-procedures.md) — 
- [Run Memory-Free Attempts Before Injecting One Prior Record](./run-memory-free-attempts-before-injecting-a-prior-record.md) — 
- [Run Parallel Coding Agents in Separate Git Worktrees](./run-parallel-coding-agents-in-separate-git-worktrees.md) — 
- [Add Resource and Network Limits to Sandboxed Code Execution Calls](./sandbox-code-execution-tools.md) — 
- [Sandbox Model-Generated Code Execution](./sandbox-model-generated-code-execution.md) — 
- [Scope Agent Threads and Long-Term Memory to One Tenant](./scope-agent-threads-and-long-term-memory-to-one-tenant.md) — 
- [Separate Planner and Executor Permissions in Multi-Step Agents](./separate-planner-and-executor-permissions.md) — 
- [Separate Untrusted-Input Agents From Acting Agents](./separate-untrusted-input-agents-from-acting-agents.md) — 
- [Set a Token and Cost Budget Per Agent Run, Not Only a Step Limit](./set-a-token-and-cost-budget-per-agent-run.md) — 
- [Set Wall-Clock Timeouts for Agent Runs, Not Just Step Budgets](./set-wall-clock-timeouts-for-agent-runs.md) — 
- [Summarize Long-Running Agent State Instead of Keeping Full History](./summarize-long-running-agent-state.md) — 
- [Test MCP Tool Descriptions Like a Public API](./test-mcp-tool-descriptions-like-a-public-api.md) — 
- [Use Progressive Disclosure for Tools and Skills](./use-progressive-disclosure-for-tools-and-skills.md) — 
- [Use Short-Lived, Audience-Bound Credentials for Each Tool Server](./use-short-lived-audience-bound-credentials-for-each-tool-server.md) — 
- [Use Subagents Only When Context Bloat or Parallel Work Demands Them](./use-subagents-only-when-context-bloat-or-parallelism-demands.md) — 
- [Use Typed Handoff Payloads and Filter the Transcript Between Agents](./use-typed-handoff-payloads-and-filter-transcripts-between-agents.md) — 
- [Validate Tool Arguments Before Execution, Not Inside the Tool](./validate-tool-arguments-before-execution.md) — 
- [Validate Tool Arguments Server-Side Before Execution](./validate-tool-arguments-server-side-before-execution.md) — 
- [Verify Tool Side Effects Instead of Trusting the Tool's Response](./verify-tool-side-effects-instead-of-trusting-the-response.md) — 
- [Write Tool Descriptions for the Model, Not the Codebase](./write-tool-descriptions-for-the-model-not-the-codebase.md) — 
