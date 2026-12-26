# Research safety slice — 2026-12-26

## Summary

- Agent: research-safety (research vertical, `evaluation-and-safety` and `foundational` folders).
- Target: 25 new entries. Actual: **25 new entries**, all in `content/research/evaluation-and-safety/`.
- `content/research/foundational/` got **0** additions: it is reserved for field-defining work and already has 20 entries. All 25 new entries are `enrichment_status: draft` with `added_date` and `last_reviewed` set to 2026-12-26 and `added_by: repo-maintainer`.
- Scope of theme: judge reliability and assurance, benchmark validity and contamination, agent red-teaming and executable harm, computer-use/multimodal safety, and factuality evaluation.

## Entries created

| Entry | Primary source | Verification note |
|---|---|---|
| `dev-2026-judge-reliability-harness` | https://arxiv.org/abs/2603.05399 | arXiv abstract + HTML sections 3-7 + RAND repo HTTP 200 |
| `schwinn-2026-coin-flip-safety` | https://arxiv.org/abs/2603.06594 | arXiv abstract + HTML conclusion/limitations + code repo HTTP 200 |
| `kc-2026-babeljudge` | https://arxiv.org/abs/2606.22329 | arXiv abstract + HTML conclusion + code repo HTTP 200 |
| `verma-2026-agentjudgebench` | https://arxiv.org/abs/2608.26623 | arXiv abstract + HTML conclusion/limitations + ACL Anthology + code path HTTP 200 |
| `li-2026-diagsafe` | https://arxiv.org/abs/2610.29225 | arXiv abstract + HTML limitations/ethics + code repo HTTP 200 |
| `rizzuto-2026-judge-assurance` | https://arxiv.org/abs/2612.25066 | arXiv abstract + HTML sections 6-7; no code repository linked |
| `chen-2026-longjudgebench` | https://arxiv.org/abs/2606.01629 | arXiv abstract + HTML limitations + code repo HTTP 200 |
| `bhat-2026-tool-calling-validity-audit` | https://arxiv.org/abs/2607.02577 | arXiv abstract + HTML conclusion; no code repository linked |
| `psychias-2026-eval-discrepancies` | https://arxiv.org/abs/2612.11906 | arXiv abstract + HTML discussion/conclusion + EvalSpec repo HTTP 200 |
| `qin-2026-benchleaking` | https://arxiv.org/abs/2611.21315 | arXiv abstract + HTML conclusion + code repo HTTP 200 |
| `li-2026-agent-safety-benchmark-taxonomy` | https://arxiv.org/abs/2605.16282 | arXiv abstract + HTML conclusions/broader impact; no code URL linked |
| `chen-2026-redagentbench` | https://arxiv.org/abs/2608.10669 | arXiv abstract + HTML conclusion; no official code repo linked |
| `li-2026-atbench` | https://arxiv.org/abs/2604.02022 | arXiv abstract + HTML discussion/limitations + code repo HTTP 200 |
| `zhu-2025-safetyflow` | https://arxiv.org/abs/2508.15526 | arXiv abstract + HTML conclusion; linked GitHub returned HTTP 404 |
| `zou-2025-ai-agent-red-teaming` | https://arxiv.org/abs/2507.20526 | arXiv abstract + HTML conclusion/appendix headings; no ART code URL linked |
| `lee-2026-nrt-bench` | https://arxiv.org/abs/2606.20408 | arXiv abstract + HTML limitations/conclusion; no code URL linked |
| `levi-2026-rift-bench` | https://arxiv.org/abs/2606.23927 | arXiv abstract + HTML limitations/conclusion + RIFT-Bench repo HTTP 200 |
| `tian-2026-safeclawbench` | https://arxiv.org/abs/2606.18356 | arXiv abstract + HTML limitations/conclusion + dataset HTTP 200 |
| `li-2026-mt-agentrisk-toolshield` | https://arxiv.org/abs/2602.13379 | arXiv abstract + HTML conclusion/limitations + ToolShield repo HTTP 200 |
| `yang-2026-agentboundary` | https://arxiv.org/abs/2609.33658 | arXiv abstract + HTML conclusion; no code repository linked |
| `cui-2026-mma-safetybench` | https://arxiv.org/abs/2610.19384 | arXiv abstract + HTML limitations/conclusion + code repo HTTP 200 |
| `chen-2026-scout` | https://arxiv.org/abs/2609.36201 | arXiv abstract + HTML discussion/conclusion + code repo HTTP 200 |
| `mohammadmirzaei-2026-osguard` | https://arxiv.org/abs/2606.15034 | arXiv abstract + HTML conclusion; no code repository linked |
| `zhang-2026-relgraph-judge` | https://arxiv.org/abs/2612.23642 | arXiv abstract + HTML conclusion/limitations; no code repository linked |
| `fan-2026-halluhard` | https://arxiv.org/abs/2602.01031 | arXiv abstract + HTML conclusion + code repo HTTP 200 |

All 25 arXiv abstract pages, all 25 PDF URLs, all linked official code/venue/dataset URLs (66 unique URLs in total) returned HTTP 200 on 2026-12-26.

## Rejected or deferred candidates

No candidate was rejected for a failed source check in this slice, but the following were not authored because the 25-entry target was reached. They are deferred, not admitted:

- `2606.03305` — The Reliability Gap in Benchmark Auditing (contamination detection failure modes).
- `2610.12083` — All Verdicts are Not Equal: Rethinking LLM Judge Reliability.
- `2609.15561` — Can We Trust the Judges? Validation of Factuality Evaluation Methods via Answer Perturbation.
- `2606.06959` — OpenHalDet (unified hallucination detection benchmark).
- `2610.08026` — The Labeling Problem in Hallucination Detection Benchmarks.
- `2609.35912` — MMSkillRisk (multimodal skill attacks).
- `2611.08281` — Multimodal-SEA (social engineering attacks on agents).
- `2603.17476` — UniSAFE (unified multimodal safety evaluation).
- `2509.23694` — SafeSearch (red-teaming search agents).
- `2506.00641` — AgentAuditor (human-level agent safety evaluation).
- `2601.02669` — FactArena (stage-wise fact-checking benchmark).
- `2601.14698` — ClaimDB (fact verification over structured data).
- `2605.09702` — Calibrate, Don't Curate (noisy LLM judges).
- Non-arXiv benchmark leads surfaced during the freshness search (OWE-Bench, LAB 2.0, MisalignmentBench, SciVisAgentBench, T1-Bench) were left to the benchmark slice; they were not authored here.

Other data-point notes:

- `zhu-2025-safetyflow`: the GitHub URL in the paper returned HTTP 404 on 2026-12-26, so the entry uses `code_url: null`, `has_code: false`, and `reproduction_status: not-reproduced`.
- `tian-2026-safeclawbench` has an open Hugging Face dataset but no standalone code link in the arXiv HTML; the entry records the dataset and `has_code: false`.
- No independent reproduction was identified for any of the 25 entries as of 2026-12-26. These are recent 2025-2026 preprints or conference papers, so this is expected.

## Validation results

Run from the repository root on 2026-12-26 after the last edit:

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed for 1,952 entries; 55 pre-existing warnings, none on the 25 files in this slice |
| `node scripts/validate-taxonomy.js` | 0 | Taxonomy validation passed for 1,952 entries |
| `node scripts/validate-structure.js` | 0 | Markdown structure passed for 1,952 entries, no warnings |
| `node scripts/validate-references.js` | 0 | Reference validation passed for 1,952 entries |
| `node scripts/validate-internal-links.js` | 0 | Passed for 2,048 files and 10,049 relative links |
| `node scripts/validate-editorial-quality.js --all` | 0 | No new findings; 454 findings suppressed by baseline |
| `node scripts/check-duplicates.js` | 0 | Duplicate ID check passed for 1,952 entries |

I also checked all 25 files for frontmatter limits: `tldr` is at most 280 characters, `key_contribution` at most 400, `enrichment_notes` at most 400, every body section meets the editorial length rules, and every `Limitations & Critiques` section is at least as long as its `Key Results` section.

## Flags for the coordinator

- **Tag gap:** `safety` is not a declared tag in `TAXONOMY.md`; these entries use declared tags such as `evaluation`, `benchmark`, `security`, `guardrails`, `alignment`, `agents`, `multimodal` and `tool-use`. A maintainer may want a dedicated safety tag, but I did not change the taxonomy.
- **Missing official artifacts:** ten entries have no verified public code URL in the paper record (`rizzuto-2026-judge-assurance`, `bhat-2026-tool-calling-validity-audit`, `li-2026-agent-safety-benchmark-taxonomy`, `chen-2026-redagentbench`, `zhu-2025-safetyflow`, `zou-2025-ai-agent-red-teaming`, `lee-2026-nrt-bench`, `yang-2026-agentboundary`, `mohammadmirzaei-2026-osguard`, `zhang-2026-relgraph-judge`). Their `reproduction_status` is `not-reproduced` and `has_code` is `false`; they should be rechecked before promotion.
- **Full-text basis:** entries are based on the arXiv abstract and HTML, including conclusion/limitations sections where present. No full-paper line-by-line check was done for every result table, and no hands-on reproduction was run. These are drafts and should stay `draft` until the normal maintainer review pass.
- **Title/abstract wording:** `yang-2026-agentboundary` reports the suite as 4,000 tasks in the abstract and 2,787 counterfactual task families in the conclusion; the entry notes both figures rather than resolving the difference.
