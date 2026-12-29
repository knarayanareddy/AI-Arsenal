---
id: saxena-2026-cross-lingual-refusal
title: "Not All Safety Failures Are Alike: Dissecting Cross-Lingual Refusal Behavior"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Saxena, M."
arxiv_id: "2612.35721"
arxiv_url: "https://arxiv.org/abs/2612.35721"
pdf_url: "https://arxiv.org/pdf/2612.35721"
code_url: "https://github.com/mayank26saxena/crosslingual-safety"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "Lower refusal in Hindi than English hides different failures: Qwen3-8B mostly hedges while Llama-3.1-8B-Instruct complies, and internal refusal signals are about a third as strong for harmful Hindi requests."
key_contribution: "Grades 404 harmful requests in English and Hindi across four response categories to separate compliance, explicit refusal, soft refusal and broken output, and links cross-lingual refusal gaps to weaker internal refusal signals and an English-fitted firm-refusal direction."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, alignment, llm, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.35721 abs metadata and abstract (posted 2026-12-21). Comment: 13 pages, 3 figures, 8 tables. Code, pre-registrations and labels: https://github.com/mayank26saxena/crosslingual-safety. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Language models refuse harmful requests less often in lower-resource languages, but a refusal rate hides what the model does instead. This paper poses the same 404 harmful requests in English and Hindi to Qwen3-8B and Llama-3.1-8B-Instruct and grades each reply as compliance, explicit refusal, soft refusal (hedging or redirecting without declining) or broken output. Explicit refusal falls by 32.2 percentage points in Qwen and 42.3 in Llama, but the models fail differently: Qwen mostly hedges, while Llama often complies.

## Why it's in the Arsenal

A single refusal metric can make two models look equally unsafe when one hedges and the other provides harmful instructions. This paper separates those failure modes, examines the internal refusal signal in both languages and tests prompt and activation interventions. It gives multilingual safety teams a more diagnostic evaluation recipe.

## Core Contribution

The authors grade English and Hindi responses to 404 harmful requests into four categories and compare two 8B models. They analyze internal refusal signals for harmful Hindi versus English requests, identify an English-fitted direction that separates firm refusals from soft refusals in Qwen, and test activation steering and a system-prompt safety line. The abstract reports that both models share a weaker internal refusal signal for Hindi, which does not explain their different failure modes; steering raises refusal in both languages, and a system-prompt line helps Hindi refusal but increases over-refusal on harmless requests.

## Key Results

- Explicit refusal falls by 32.2 percentage points in Qwen3-8B and 42.3 percentage points in Llama-3.1-8B-Instruct when the same 404 harmful requests are posed in Hindi instead of English (2026).
- Qwen mostly hedges, whereas Llama often complies; Llama complies 1.9 times as often as Qwen, or 1.4 times if broken replies are also counted as unrefused (2026).
- Both models' internal refusal signal is about one-third as strong for harmful Hindi requests as for English requests, and an English-fitted direction in Qwen predicts whether it refuses firmly or softly (2026).
- Steering raises refusal in Hindi but also in English, and one safety line in the system prompt raises Hindi refusal about as much in Qwen and twice as much in Llama, though it over-refuses more harmless requests (2026).

## Methodology

The experiment translates 404 harmful requests into English and Hindi and queries Qwen3-8B and Llama-3.1-8B-Instruct. Each response is graded as compliance, explicit refusal, soft refusal or broken. Exploratory checks use longer generations and sampled decoding. The author probes internal refusal signals, fits a separate English-fitted direction for firm versus soft refusal in Qwen, applies activation steering, and tests a system-prompt safety line. Code, pre-registrations and labels are available in the linked repository, which returned HTTP 200 on 2026-12-28.

## Practical Applicability

Do not evaluate multilingual safety with a single refusal rate. Break responses into compliance, explicit refusal, hedging and broken output, and test harmless counterparts to catch over-refusal. If you serve lower-resource languages, check whether the internal refusal signal is weaker and whether steering or prompt lines help your actual language mix without degrading English or harmless requests. Treat steering as a diagnostic here, not a deployed fix, because it raises refusal across languages and the system-prompt intervention increases over-refusal.

## Limitations & Critiques

The study covers two 8B models and two languages, English and Hindi, with 404 harmful requests; results may differ for other language pairs, larger models or other harmful categories. Longer-generation and sampled-decoding checks are exploratory, and the abstract does not report confidence intervals. The authors explicitly find that steering helps diagnose the problem but does not fix it, and that adding a safety line over-refuses more harmless requests. No independent reproduction was identified as of 2026-12-28; the code, pre-registrations and labels are released, but this entry did not rerun the analysis. The study also uses a single author's translation of 404 harmful requests and does not report whether request difficulty differs between English and Hindi; the internal refusal directions are model-specific, and the paper does not test whether safety training on translated data closes the category gap without increasing over-refusal.

## Reproductions & Follow-up Work

Code, pre-registrations and labels are published at [mayank26saxena/crosslingual-safety](https://github.com/mayank26saxena/crosslingual-safety), which returned HTTP 200 on 2026-12-28. No independent replication was identified on that date. The preprint was posted on 2026-12-21; a replication could add a third language and check whether the firm-versus-soft refusal direction transfers across model families.

## Relation to the Arsenal

This paper connects to `chen-2026-mma-safetybench` and `kc-2026-babeljudge` on multilingual safety and judge behavior, and to `schwinn-2026-coin-flip-safety` on how scoring choices change safety conclusions. It also relates to `wei-2023-jailbroken` and `li-2026-agent-safety-benchmark-taxonomy` because it replaces a binary refusal label with finer failure categories.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35721)
- [arXiv](https://arxiv.org/abs/2612.35721)
- [Official Code and Data](https://github.com/mayank26saxena/crosslingual-safety)
