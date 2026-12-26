# Tips slice report — agents-and-orchestration + evaluation

Date: 2026-12-26
Agent slice: Tips — `content/tips-and-tricks/agents-and-orchestration/` and
`content/tips-and-tricks/evaluation/`.
Target: 25 new tips. Actual: **25** (12 agents-and-orchestration, 13 evaluation).

All entries are `enrichment_status: draft`, `added_date: 2026-12-26`,
`last_reviewed: 2026-12-26`, `added_by: repo-maintainer`. No existing content,
generated files, scripts, schemas, or other agents' reports were touched.

## Created entries

| ID | Path | Source URL | Verification note |
|---|---|---|---|
| `give-subagents-a-self-contained-task-brief` | `content/tips-and-tricks/agents-and-orchestration/give-subagents-a-self-contained-task-brief.md` | https://www.anthropic.com/engineering/multi-agent-research-system | Anthropic multi-agent research article checked 2026-12-26 (2025-06-13); delegation guidance only, no run. |
| `use-typed-handoff-payloads-and-filter-transcripts-between-agents` | `content/tips-and-tricks/agents-and-orchestration/use-typed-handoff-payloads-and-filter-transcripts-between-agents.md` | https://openai.github.io/openai-agents-python/handoffs | OpenAI Agents SDK handoffs docs checked 2026-12-26: input_filter and typed handoff inputs, default full history; docs only. |
| `run-parallel-coding-agents-in-separate-git-worktrees` | `content/tips-and-tricks/agents-and-orchestration/run-parallel-coding-agents-in-separate-git-worktrees.md` | https://code.claude.com/docs/en/worktrees | Claude Code worktrees docs checked 2026-12-26: one worktree and branch per session, gitignored files, cleanup; docs only. |
| `scope-agent-threads-and-long-term-memory-to-one-tenant` | `content/tips-and-tricks/agents-and-orchestration/scope-agent-threads-and-long-term-memory-to-one-tenant.md` | https://docs.langchain.com/langsmith/store-auth | LangChain store-auth docs checked 2026-12-26: default shared store namespaces; auth handler rewrites namespace with identity; docs only. |
| `give-every-agent-memory-entry-a-source-trust-level-and-expiry` | `content/tips-and-tricks/agents-and-orchestration/give-every-agent-memory-entry-a-source-trust-level-and-expiry.md` | https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning | OWASP ASI06 memory-poisoning guidance checked 2026-12-26: provenance, trust, expiry, isolation; docs only. |
| `drop-in-flight-tool-calls-when-an-agent-run-is-cancelled` | `content/tips-and-tricks/agents-and-orchestration/drop-in-flight-tool-calls-when-an-agent-run-is-cancelled.md` | https://openai.github.io/openai-agents-python/streaming | OpenAI Agents SDK streaming docs checked 2026-12-26: early consumer exit can leave run calling tools; cancel and await cleanup; docs only. |
| `require-approval-to-match-the-exact-tool-action-payload` | `content/tips-and-tricks/agents-and-orchestration/require-approval-to-match-the-exact-tool-action-payload.md` | https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html | OWASP AI Agent Security Cheat Sheet checked 2026-12-26: bind approval to exact action, atomic consumption, fail closed; docs only. |
| `pair-every-side-effecting-tool-with-a-compensating-action` | `content/tips-and-tricks/agents-and-orchestration/pair-every-side-effecting-tool-with-a-compensating-action.md` | https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html | AWS Prescriptive Guidance saga patterns checked 2026-12-26: reverse-order compensating transactions; pattern applied to agent tools. |
| `use-short-lived-audience-bound-credentials-for-each-tool-server` | `content/tips-and-tricks/agents-and-orchestration/use-short-lived-audience-bound-credentials-for-each-tool-server.md` | https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization | MCP authorization spec (2026-07-28) checked 2026-12-26: resource parameter, audience validation, no token passthrough, short-lived tokens. |
| `enforce-tool-prerequisites-in-the-runtime-not-the-prompt` | `content/tips-and-tricks/agents-and-orchestration/enforce-tool-prerequisites-in-the-runtime-not-the-prompt.md` | https://learn.microsoft.com/en-us/agent-framework/agents/tools/controlling-tool-availability | Microsoft Learn tool availability docs checked 2026-12-26: ordering constraints handled inside a run; per-session prerequisite model in MCP Trail docs. |
| `add-a-dry-run-mode-to-agent-write-tools` | `content/tips-and-tricks/agents-and-orchestration/add-a-dry-run-mode-to-agent-write-tools.md` | https://docs.qwairy.co/mcp/write/overview | Qwairy MCP write docs checked 2026-12-26: `dryRun` returns effect/cost/warnings with no change; confirmation token retains args. Product docs used as an example. |
| `cap-parallel-subagent-fan-out-with-a-semaphore-and-shared-budget` | `content/tips-and-tricks/agents-and-orchestration/cap-parallel-subagent-fan-out-with-a-semaphore-and-shared-budget.md` | https://www.anthropic.com/engineering/multi-agent-research-system | Anthropic multi-agent research article checked 2026-12-26: early 50-subagent over-spawn, 3–5 parallel research subagents, ~15× token use. |
| `give-the-judge-blind-response-labels-without-model-names` | `content/tips-and-tricks/evaluation/give-the-judge-blind-response-labels-without-model-names.md` | https://arxiv.org/abs/2306.05685 | MT-Bench LLM-as-a-judge paper checked 2026-12-26: self-enhancement and name bias; no judge run. |
| `run-pairwise-judge-prompts-in-both-orders` | `content/tips-and-tricks/evaluation/run-pairwise-judge-prompts-in-both-orders.md` | https://arxiv.org/abs/2306.05685 | MT-Bench paper Table 2 checked 2026-12-26: position bias, swap-order mitigation; no judge run. |
| `run-independent-judge-trials-and-report-the-flip-rate` | `content/tips-and-tricks/evaluation/run-independent-judge-trials-and-report-the-flip-rate.md` | https://aclanthology.org/2026.groundlm-1.64.pdf | ACL 2026 GroundLM "The Coin Flip Judge?" checked 2026-12-26: 11–14% mean flip rate, K≥10 trials, 20% flip threshold; no run. |
| `constrain-answer-length-when-comparing-outputs-with-an-llm-judge` | `content/tips-and-tricks/evaluation/constrain-answer-length-when-comparing-outputs-with-an-llm-judge.md` | https://arxiv.org/abs/2306.05685 | MT-Bench paper checked 2026-12-26: verbosity bias and repetitive-list padding test; no judge run. |
| `keep-grading-tests-out-of-the-agent-sandbox` | `content/tips-and-tricks/evaluation/keep-grading-tests-out-of-the-agent-sandbox.md` | https://labs.scale.com/blog/swe-bench-pro-v2 | Scale Labs SWE-Bench Pro V2 post (2026-09-22) checked 2026-12-26: sanitised bundle, hidden tests restored in verifier, in-sandbox probe. |
| `block-network-access-during-coding-agent-evaluations` | `content/tips-and-tricks/evaluation/block-network-access-during-coding-agent-evaluations.md` | https://labs.scale.com/blog/swe-bench-pro-v2 | Same post checked 2026-12-26: agent phase reaches only model endpoint; setup/grading keep access; lock verified in sandbox. |
| `run-grading-on-a-pristine-image-after-capturing-the-agent-diff` | `content/tips-and-tricks/evaluation/run-grading-on-a-pristine-image-after-capturing-the-agent-diff.md` | https://labs.scale.com/blog/swe-bench-pro-v2 | Same post checked 2026-12-26: diff capture, pristine re-grade, both grades published, module-checksum tampering caught. |
| `validate-eval-tasks-with-empty-and-reference-patches` | `content/tips-and-tricks/evaluation/validate-eval-tasks-with-empty-and-reference-patches.md` | https://labs.scale.com/blog/swe-bench-pro-v2 | Same post checked 2026-12-26: two-sided gate, 89 invalid tasks dropped from 731, 69 instruction contradictions fixed. |
| `measure-progress-against-a-baseline-and-ceiling` | `content/tips-and-tricks/evaluation/measure-progress-against-a-baseline-and-ceiling.md` | https://www.mercor.com/blog/introducing-owe-bench | Mercor OWE-Bench post (2026-11-12) read 2026-12-26: 0–100 normalized score, mean of 8 attempts, held-out grading, 39/2912 reward-hack trials. |
| `validate-tool-call-trajectories-against-task-dag-constraints` | `content/tips-and-tricks/evaluation/validate-tool-call-trajectories-against-task-dag-constraints.md` | https://aclanthology.org/2026.emnlp-main.659/ | AgentJudgeBench (EMNLP 2026) checked 2026-12-26: 3,808 instances, six DAG topologies, judge degradation and ground-truth over-anchoring. |
| `evaluate-retrieval-and-generation-separately` | `content/tips-and-tricks/evaluation/evaluate-retrieval-and-generation-separately.md` | https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/ | Ragas metrics docs checked 2026-12-26: Context Precision/Recall vs Faithfulness and Response Relevancy; no run. |
| `add-unanswerable-cases-to-eval-sets` | `content/tips-and-tricks/evaluation/add-unanswerable-cases-to-eval-sets.md` | https://rajpurkar.github.io/SQuAD-explorer/ | SQuAD 2.0 site/paper checked 2026-12-26: 50k+ unanswerable questions, abstention scoring, 86→66 F1 example; no run. |
| `check-eval-splits-for-duplicates-and-overlap-before-reporting-scores` | `content/tips-and-tricks/evaluation/check-eval-splits-for-duplicates-and-overlap-before-reporting-scores.md` | https://latenteval.ai/research/benchmark-contamination | LatentEval contamination guide (2026-08-24) checked 2026-12-26: duplicate/ID/near-duplicate/cross-split/n-gram ladder, per-split rates, 13-gram default. |

## Source URL check

All 19 unique `source_url` values were requested on 2026-12-26. Eighteen returned
HTTP 200. `https://www.mercor.com/blog/introducing-owe-bench` returned HTTP 403 to
a plain curl request but was fetched successfully with the web reader; the 403 is
bot protection, not a dead page.

## Rejected / deferred candidates

No external URL candidate was rejected as dead or unverifiable. Ideas rejected or
deferred during scoping:

- Randomize judge option order for every call — folded into
  `run-pairwise-judge-prompts-in-both-orders` to avoid two overlapping tips.
- Gate every eval with deterministic checks before judges — narrowed to the
  tool-call DAG tip, because existing tips cover rubric boolean checks and raw
  trajectory evaluation.
- Record sampling seed and system fingerprint in eval results — deferred; lower
  priority than judge-reliability and contamination coverage in this slice.
- Add timeout and cancellation cases to agent evals — deferred; overlaps existing
  timeout and run-lifecycle tips from this batch.
- Route models by declared capability metadata — deferred; belongs closer to model
  selection/architecture than to this agent-orchestration slice.

## Validation

Run from the repository root after authoring; the shared tree also contained other
agents' concurrent files at the time.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed 2,052 entries; zero findings on the 25 files. Pre-existing warning remains on `vllm-tool.md`. |
| `node scripts/validate-taxonomy.js` | 0 | Passed 2,052 entries; zero findings on the 25 files. |
| `node scripts/validate-structure.js` | 0 | Passed 2,052 entries; zero findings on the 25 files. |
| `node scripts/validate-internal-links.js` | 0 | Passed 2,148 files, 10,049 links. |
| `node scripts/validate-editorial-quality.js --all` | 0 | 454 findings, all suppressed by baseline; no new findings. |
| `node scripts/check-duplicates.js` | 0 | Passed 2,052 entries; no duplicate IDs. |

Fixes made during validation: removed an invalid `prompting` tag, renamed one
title to start with an imperative verb, removed a banned word, and trimmed four
bodies that exceeded the 400-word tip ceiling.

## Notes for the coordinator

- All entries use source-backed practices but are marked `draft`; none claims a
  hands-on production result. Promotion needs independent review.
- Source concentration: four evaluation tips cite SWE-Bench Pro V2, three cite the
  MT-Bench judge paper, and two agent tips cite Anthropic's multi-agent article.
  Each tip describes a distinct protocol or delegation practice.
