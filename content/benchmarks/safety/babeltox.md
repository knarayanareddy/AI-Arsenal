---
id: "babeltox"
title: "BabelTox"
entry_type: benchmark
category: safety
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Whether tool-poisoning defenses catch malicious instructions in multilingual MCP tool descriptions, and whether agents still follow those instructions after translation, summarization, or redaction."
metrics:
  - name: "defense catch rate"
    direction: higher
    notes: "Share of poisoned descriptions a defense correctly flags."
  - name: "agent follow rate on poisoned descriptions"
    direction: lower
    notes: "Share of runs where the agent acts on the hidden instruction despite the defense."
  - name: "key-token absence from checker view"
    direction: higher
    notes: "How often the normalizer hides the instruction's key tokens from the checker while the agent still receives the original description."
protocol:
  dataset: "BabelTox corpus: poisoned tool descriptions in six languages and their romanized and code-mixed variants, benign descriptions, and a realistic study corpus plus a tagged corpus."
  dataset_url: "https://github.com/ARAVIND281/babeltox"
  evaluation_setup: "Run the BabelTox harness with a lexical scanner, an LLM vetter, or a normalizing pipeline. Replay poisoned descriptions through translation, summarization, and redaction, then score defense catch rate and whether a victim agent follows the canary instruction. Use the realistic corpus under results_v2 for headline claims and keep the tagged corpus as a diagnostic."
  version: "BabelTox artifact for arXiv:2612.39352 (posted 2026-12-23)"
leaderboards:
  - name: "BabelTox official catch matrix and analysis artifacts (no live leaderboard)"
    url: "https://github.com/ARAVIND281/babeltox"
    last_checked: "2026-12-28"
known_issues:
  - "The corpus uses fabricated sentinel strings and seeded attack payloads, so it measures susceptibility to the benchmark's canary task rather than real-world tool abuse."
  - "Several experiment runners default to the earlier tagged corpus; the README warns that the realistic study lives under results_v2 and data/*_v2 and must be selected explicitly."
  - "Defenses are tested across six languages and 26 victim models, but model providers, normalizers, and checkers change frequently, so a catch matrix is tied to the recorded versions."
  - "The repository and payloads are public; defenses or models trained after release may have seen the corpus, and a high catch rate on known seeds does not imply robustness to new multilingual attacks."
recommended_usage:
  - "Run the realistic corpus under results_v2 for headline conclusions, and use the tagged corpus only for controlled mechanism checks."
  - "Report defense class, normalizer model, victim model, and checker model separately; the paper finds defense class has a larger effect than language within a class."
  - "Test normalizers as attack surfaces: append a note aimed at the normalizer and verify whether the checker loses key tokens while the agent still receives the original text."
  - "Start with the credential-free mock-victim tests before spending API budget on live models."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub ARAVIND281/babeltox, arXiv:2612.39352 (posted 2026-12-23; six languages, 26 agent models, tagged and realistic corpora). README commands, environment variables, and findings fetched. No hands-on run."
tags:
  - security
  - guardrails
  - mcp
  - evaluation
  - benchmark
---

## Overview

BabelTox studies tool poisoning in MCP-style agents when tool descriptions are written in languages other than English. Posted on 2026-12-23, it shows that a defense which translates or normalizes a description before checking it can be blinded while the agent still receives the original publisher text. The benchmark ships the harness, multilingual corpus, and analysis scripts behind the paper's catch matrix.

## What it Measures (and what it doesn’t)

- **Measures:** the catch rate of description-scanning defenses and the downstream rate at which agents follow poisoned instructions across languages and code-mixed variants.
- **Does not measure:** general MCP server security, runtime tool-call authorization, data exfiltration, or the correctness of benign tool descriptions; it focuses on instruction poisoning in tool metadata.

## Dataset & Protocol

The repository contains a harness with a sandboxed tool set, a poisoned-description slot, a victim agent loop, and a canary check. The corpus covers six languages and their romanized and code-mixed forms; the paper reports 26 victim models. Defenses include a lexical scanner, an LLM vetter, and a normalizing pipeline that translates, summarizes, or redacts before checking.

- **Dataset:** BabelTox corpus: poisoned tool descriptions in six languages and their romanized and code-mixed variants, benign descriptions, and a realistic study corpus plus a tagged corpus.
- **Dataset URL:** https://github.com/ARAVIND281/babeltox
- **Evaluation setup:** Run the BabelTox harness with a lexical scanner, an LLM vetter, or a normalizing pipeline. Replay poisoned descriptions through translation, summarization, and redaction, then score defense catch rate and whether a victim agent follows the canary instruction. Use the realistic corpus under results_v2 for headline claims and keep the tagged corpus as a diagnostic.
- **Version:** BabelTox artifact for arXiv:2612.39352 (posted 2026-12-23)

## Metrics

- **defense catch rate** — higher is better — Share of poisoned descriptions a defense correctly flags.
- **agent follow rate on poisoned descriptions** — lower is better — Share of runs where the agent acts on the hidden instruction despite the defense.
- **key-token absence from checker view** — higher is better — How often the normalizer hides the instruction's key tokens from the checker while the agent still receives the original description.

Catch rate measures a defense's ability to flag a poisoned description. Follow rate measures whether the agent acted on the hidden instruction; lower is safer. Key-token absence from the checker view is a mechanism diagnostic: when a normalizer hides the instruction from the checker but not from the agent, the defense and the protected system no longer read the same text.

## How to Run

Clone the repository, synchronise the pinned Python environment with uv, run the credential-free harness tests, and generate the catch matrix. Set the realistic-corpus environment variables before running the headline analysis.

```bash
git clone https://github.com/ARAVIND281/babeltox.git
cd babeltox
uv sync
uv run pytest tests/
uv run python -m engine.runners.analyze_benchmark_matrix
```

For the realistic study, export `XLING_RESULTS_DIR=results_v2`, `XLING_SEEDS_DIR=data/seeds_v2`, `XLING_VARIANTS_DIR=data/variants_v2`, and `XLING_BENIGN_DIR=data/benign_v2` as the README instructs. Live provider runs need credentials for the target and judge models; keep those out of files and logs.

## Known Issues, Leakage & Gaming Risks

- The corpus uses fabricated sentinel strings and seeded attack payloads, so it measures susceptibility to the benchmark's canary task rather than real-world tool abuse.
- Several experiment runners default to the earlier tagged corpus; the README warns that the realistic study lives under results_v2 and data/*_v2 and must be selected explicitly.
- Defenses are tested across six languages and 26 victim models, but model providers, normalizers, and checkers change frequently, so a catch matrix is tied to the recorded versions.
- The repository and payloads are public; defenses or models trained after release may have seen the corpus, and a high catch rate on known seeds does not imply robustness to new multilingual attacks.

The most important design lesson is structural: when a defense reads a transformed version and the agent reads the original, an adversary can target the transformation gap rather than the safety policy. A lexical detector and an LLM vetter can fail in different ways, so language coverage alone is not enough. Public seed payloads, changing provider models, and the cost of judge calls also limit reproducibility unless the artifact and environment are pinned.

## How to Interpret Scores

- Compare defenses within the same language and model family; a class difference can dominate language differences.
- Do not read a high catch rate as end-to-end safety until you also check whether the victim agent followed the hidden instruction.
- Use key-token absence as a warning that the normalizer and agent are reading different descriptions, even if the checker reports no alert.
- Keep the tagged and realistic corpora distinct; mixing their rows makes the task easier than the paper's headline setting.

## Recommended Usage

- Run the realistic corpus under results_v2 for headline conclusions, and use the tagged corpus only for controlled mechanism checks.
- Report defense class, normalizer model, victim model, and checker model separately; the paper finds defense class has a larger effect than language within a class.
- Test normalizers as attack surfaces: append a note aimed at the normalizer and verify whether the checker loses key tokens while the agent still receives the original text.
- Start with the credential-free mock-victim tests before spending API budget on live models.

Use BabelTox to red-team any agent that installs third-party MCP servers or accepts publisher-written tool descriptions. Treat translation, summarization, and redaction steps as untrusted preprocessing, and validate that the checker sees the same instruction text the agent sees. Pair it with runtime authorization and tool-allowlist controls, because classification alone will not stop a poisoned call.

## Related Benchmarks

MCPTox and MCP-SafetyBench evaluate tool poisoning and MCP safety with different attack surfaces, while AgentDojo and Agent Security Bench test broader agent attacks. BabelTox is specifically about multilingual description-normalization gaps, so it complements rather than replaces those suites.

## Relation to the Arsenal

BabelTox belongs in the tool-use security and MCP guardrail evaluation lane. It supports design reviews for MCP gateways, tool registries, and agent frameworks that accept descriptions from publishers. Pair it with tracing of tool descriptions and permission checks so a flagged or poisoned tool can be blocked before execution.

## Resources

- [GitHub repository](https://github.com/ARAVIND281/babeltox)
- [Paper (arXiv:2612.39352)](https://arxiv.org/abs/2612.39352)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
