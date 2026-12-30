---
id: extruct
name: Extruct
type: tool
job:
  - web-scraping
  - structured-output
description: "Open-weight document extraction models that locate answer spans, then draft typed fields in parallel with lower compute"
url: "https://github.com/expandai/expand-extruct"
cost_model: open-source
pricing_detail: "Apache-2.0 code and weights; requires an NVIDIA GPU and gated Gemma 4 base models."
tags:
  - data
  - llm
  - structured-output
  - experimental
  - rag
maturity: experimental
stack:
  - python
free_tier: true
free_tier_limits: "Open-source code and weights are free; base Gemma 4 models are gated on Hugging Face and need accepted terms."
self_hostable: true
open_source: true
source_url: "https://github.com/expandai/expand-extruct"
docs_url: "https://github.com/expandai/expand-extruct#readme"
github_url: "https://github.com/expandai/expand-extruct"
alternatives:
  - extend-ai
  - reducto
  - docling
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Open-weight point-then-write extractor with a published benchmark improvement, but released on 2026-12-16 with one public repo and no independent production reports."
status: active
phase: data-ingestion
audience:
  - prototype
  - research
best_when:
  - "You have typed field-extraction work such as invoices, contracts, or receipts and NVIDIA GPUs, and want to self-host open weights instead of calling a per-page API."
  - "You want to inspect or retrain the extraction recipe, because the repository includes both the inference code and the training pipeline."
avoid_when:
  - "You need CPU-only inference or a hosted service with a service-level agreement; Extruct expects CUDA GPU memory of about 11-31 GB depending on model size."
  - "Your inputs are scanned images or complex PDF layouts, because the documented request format takes plain text and the repository includes no OCR or layout parser."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: Expand blog (2026-12-16), github.com/expandai/expand-extruct README and LICENSE (Apache-2.0), ungh metadata (1 star, created 2026-12-16), HN item 50928977. No model run or independent reproduction."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50928977"
    date: "2026-12-17"
    description: "Show HN launch for Extruct; 4 points and 0 comments on 2026-12-17."
---

## Overview

Extruct is a family of three open-weight extraction models from Expand that map a plain-text document and a typed field schema to one value per field, or `null` when the text does not answer. The repository contains inference code, a training pipeline, and a synthetic document generator. Expand introduced it on 2026-12-16 with an Extract Index comparison, and it appeared on Hacker News the next day.

## Why It's in the Arsenal

The catalog's document-extraction APIs are mostly hosted products billed per page. Extruct gives engineering teams a self-hosted option whose weights, training data recipe, and evaluation harness are public. That matters when the schema is fixed and the documents are private enough that sending every page to a third-party parser is a poor fit.

## Key Features

- Three model sizes built on Gemma 4 E2B, E4B, and 12B checkpoints, with trained LoRA adapters and extraction heads.
- Typed output for text, number, date, time, datetime, duration, and list fields, with `null` for fields the document does not answer.
- A point-then-write decoder: extraction heads locate spans and arithmetic inputs first, then a writer fills the fields in parallel.
- Apache-2.0 inference code, training pipeline, synthetic document generator, and dataset converters.
- Evaluation command for JSONL suites in the Extract Index request format.

## Architecture / How It Works

The prompt places the document, the field list, and one line per field in a single sequence. During the point pass, extraction heads read the model's hidden state at each field line and predict a span, an arithmetic operation, list membership, or an empty value. The write pass then verifies drafted tokens in parallel and emits the final JSON value for each field. The published recipe adds a rank-32 LoRA adapter to every linear layer of the language model, trains the adapter and heads together, and then retrains the heads on the model's own answers. The released models were trained on 83,226 requests across SQuAD 2.0, DROP, TAT-QA, CUAD, CORD v2, Few-NERD, and 15,000 synthetic business documents. Requests have an 8,192 KV-slot limit, and first load compiles CUDA graphs for several minutes to about 20 minutes depending on the model.

## Getting Started

The repository targets Linux with an NVIDIA GPU, CUDA 12.6 drivers, and `uv`. Accept the Gemma 4 terms on Hugging Face and authenticate before the first run.

```bash
git clone https://github.com/expandai/expand-extruct
cd expand-extruct
uv sync
hf auth login
uv run expand-extruct extract --model medium --request examples/request.json
```

Model memory is roughly 11 GB for small, 17 GB for medium, and 31 GB for large. The README also shows a Python `ExtractModel.load('medium')` path for application code.

## Use Cases

1. **Invoice and receipt extraction on private hardware**: send plain text from your own parser to a local model and receive typed values for invoice number, total, dates, and line items.
2. **Contract and form field checks**: define a schema once and run it over document sets where the presence or absence of a field is itself important.
3. **Extraction model research**: reuse the training pipeline and synthetic generator to test a different base model, field type, or domain corpus.

## Strengths

Extruct's main technical contribution is the split decoder: the point stage narrows each answer before the writer generates tokens, so the model verifies drafted tokens instead of generating every field token by token. The published results also show why the authors shuffled SQuAD 2.0 questions: the order leak had inflated one early model by about 40 points, and the released large model stayed near 90.9 with or without drafts. The training pipeline and exclusion list make the benchmark claims inspectable rather than opaque.

## Limitations / When NOT to Use

This is a day-one repository with one star and no independent reproduction as of 2026-12-28. It needs a CUDA GPU, gated Gemma base checkpoints, and a lengthy compile step; it is not a CPU library. The request format accepts plain text, so scanned PDFs, figures, and complex tables need an upstream OCR or layout parser first. The benchmark is run by the model's authors on the SystemOne Extract Index, and the released models were trained on an earlier data build than the current pipeline: the current build holds out 100 CORD receipts that were in the released training set. The README discloses that gap and reports a small development-set difference; users should still measure on their own fields before trusting any score.

## Integration Patterns

- Run a PDF parser such as Docling or MinerU first, then pass extracted plain text and the field schema to Extruct as an offline batch step.
- Pin the Hugging Face weight revisions and model size in your deployment, because the loader checks every file's SHA-256 and base checkpoint commit.
- Wrap the CLI or Python model behind an internal extraction service, and compare its answers with a held-out set before replacing a hosted API.
- Keep the training pipeline in a separate environment from inference so the compiled graphs and GPU memory budget do not mix with training jobs.

## Resources

- [Extruct GitHub repository](https://github.com/expandai/expand-extruct)
- [Introducing Extruct (2026-12-16)](https://expand.ai/blog/fast-accurate-structured-data-from-documents)
- [Expand platform](https://expand.ai/)

## Buzz & Reception

Extruct launched with an Expand blog post on 2026-12-16 and a Show HN thread on 2026-12-17 that recorded 4 points and no comments. The GitHub repository had 1 star on 2026-12-28 and no release tags. No independent benchmark, customer report, or production case study was found for this entry; the performance figures come from the vendor's own post and repository.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
