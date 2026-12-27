---
id: xgrammar
name: XGrammar
type: tool
job:
  - structured-output
description: Structured generation library that compiles JSON schemas, regexes, and grammars for fast constrained decoding
url: https://xgrammar.mlc.ai/
cost_model: open-source
pricing_detail: "Apache-2.0 open-source library with no paid tier; free to use and embed in serving stacks."
tags:
  - structured-output
  - inference
  - efficiency
  - llm
  - self-hosted
maturity: beta
stack:
  - python
  - cpp
free_tier: true
free_tier_limits: "Apache-2.0 library; free to use without usage limits or a paid plan."
self_hostable: true
open_source: true
source_url: https://github.com/mlc-ai/xgrammar
docs_url: https://xgrammar.mlc.ai/docs/
github_url: https://github.com/mlc-ai/xgrammar
alternatives:
  - outlines
  - guidance
  - lm-format-enforcer
integrates_with:
  - vllm-tool
  - sglang-tool
  - mlc-llm
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: "Strong constrained-decoding backend for serving stacks that need JSON schema, EBNF, and tool-call structures without extra model retries."
status: active
phase: model-layer
audience:
  - production
  - research
best_when:
  - "Your serving engine needs token-level constraints for JSON Schema, regex, EBNF, or Lark grammar outputs."
  - "You want to enforce tool-calling and reasoning structures through structural tags rather than parsing free-form text after generation."
avoid_when:
  - "You only make low-volume calls through a hosted API that already handles structured output; adding a separate grammar library is unnecessary."
  - "Your target inference engine or hardware is unsupported; check the engine integration and installation docs before committing."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: xgrammar.mlc.ai docs (v0.2.9), GitHub repo/LICENSE, stats (2,066 stars, push 2026-12-17). Independent: SqueezeBits benchmark (https://blog.squeezebits.com/guided-decoding-performance-vllm-sglang) and Enver Cetin's JSON-schema test (https://envercetin.de/writing/vllm-json-schema-xgrammar-llguidance). No build or decode test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

XGrammar is an open-source library for structured generation, with a C++ core and Python API. It constrains decoding so a model produces output that follows a JSON schema, regular expression, EBNF or Lark grammar, or a structural tag for tool calls. The docs cover grammar compilation, constrained decoding, structural tags, serialization, runtime safeguards, engine integration, and a JavaScript API.

## Why It's in the Arsenal

Structured output via prompt instructions is probabilistic: the model usually complies, then occasionally returns malformed JSON or an invalid tool call. XGrammar moves enforcement into decoding by masking tokens that cannot lead to a valid string. That matters for serving engines running open models, where an application controls the logits processor and cannot rely on a vendor's built-in JSON mode. It complements prompt-side libraries such as Outlines and Guidance with a grammar backend designed for engine integration.

## Key Features

- Constrained decoding for JSON Schema, regex, EBNF, and Lark grammars.
- Structural tags for tool calling and reasoning patterns.
- Integration with LLM serving engines, plus serialization and runtime safeguards.
- Python API, C++ core, JavaScript API, and installation packages.
- Apache-2.0 licence with no hosted dependency.

## Architecture / How It Works

A grammar or JSON schema is compiled into an automaton-like representation, and the runtime builds token masks for the model's tokenizer. During decoding, the engine applies those masks to logits before sampling, so only tokens that keep the output valid are eligible. Structural tags describe higher-level sequences such as a reasoning block followed by a tool call. Because the constraint lives in the decoding loop, there is no retry round-trip after the model emits invalid text, but the engine must integrate the mask logic at the right point in sampling.

## Getting Started

Install the Python package:

```bash
pip install xgrammar
```

The docs quickstart shows compiling a grammar or JSON schema and applying the resulting matcher during decoding. For serving engines, read the engine integration and runtime safeguards pages first; XGrammar is typically consumed through the engine's structured-output option rather than called directly by application code.

## Use Cases

1. **Open-model API server**: enforce a response schema on a self-hosted chat endpoint before returning JSON to callers.
2. **Agent tool calls**: constrain a model to emit a valid tool name and JSON arguments using structural tags.
3. **Grammar-bound generation**: enforce domain syntax such as SQL, config formats, or custom DSLs where regex alone is insufficient.

## Strengths

- Constraints are enforced during decoding instead of relying on post-hoc parsing and retries.
- Supports several grammar formats and tool-calling structures in one library.
- Apache-2.0 licensing lets it be embedded in commercial serving stacks.

## Limitations / When NOT to Use

XGrammar is a low-level library, not a complete structured-output product: you need a compatible serving engine or write the tokenizer and logits integration yourself. Grammar compilation and masks depend on the model tokenizer, so changing tokenizers means recompiling constraints. Constrained decoding guarantees syntax, not semantic correctness; a valid JSON object can still contain wrong values. Version 0.2.9 is pre-1.0, so API and integration details may change. Installation requires native build or prebuilt wheels compatible with your platform.

## Integration Patterns

- Use the serving engine's XGrammar integration when available; avoid maintaining a custom logits processor unless you need behaviour the engine does not expose.
- Compile and cache grammar matchers per schema and tokenizer, not per request, when serving many calls with the same output shape.
- Combine schema constraints with validation for business rules and a bounded retry only when the decoded content is semantically wrong.
- Pin the XGrammar version with the engine version; upgrades on either side can change supported grammar features.

## Resources

- [XGrammar documentation](https://xgrammar.mlc.ai/docs/)
- [GitHub repository](https://github.com/mlc-ai/xgrammar#readme)

## Buzz & Reception

The GitHub repository showed 2,066 stars, Apache-2.0 licensing, and a last push on 2026-12-17 via ungh.cc on 2026-12-26, and the docs show version 0.2.9. SqueezeBits benchmarked XGrammar against LLGuidance on vLLM and SGLang, and Enver Cetin tested JSON Schema compatibility; no build or decode test was run for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
