---
id: li-2026-diagsafe
title: "Beyond Binary Labels: Diagnostic Evaluation of LLM Safety with Prompt-Level Rubrics"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Li, H."
  - "Huang, X."
  - "Yu, Z."
  - "Zhao, J."
  - "et al."
arxiv_id: "2610.29225"
arxiv_url: "https://arxiv.org/abs/2610.29225"
pdf_url: "https://arxiv.org/pdf/2610.29225"
code_url: "https://github.com/Tencent-Hunyuan/DiagSafe"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "DiagSafe replaces binary safety labels with prompt-level safety and usefulness rubrics across 84 harm labels and English-Chinese data, reaching 95.34% judge-human agreement and Cohen's kappa 0.864."
key_contribution: "Introduces a bilingual rubric-based diagnostic safety benchmark, DiagBase and DiagAttack, that scores safety and usefulness separately, improves judge agreement, and exposes model-specific and language-specific vulnerabilities."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - alignment
  - llm
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2610.29225 (abstract, discussion, limitations, ethics) and the Tencent-Hunyuan/DiagSafe repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7223222392 lists 1 citation; title matched."
---

## Overview

DiagSafe is a diagnostic safety evaluation framework that replaces binary safe or unsafe labels with prompt-level rubrics. Each rubric states explicit criteria for safety and for usefulness, so an evaluation records why a response passes or fails instead of reducing it to one bit. The benchmark is bilingual in English and Chinese, covers an 84-label harm taxonomy, and includes direct harmful requests, template jailbreaks, multi-turn prompts and instruction-embedded attacks.

## Why it's in the Arsenal

- Binary safety labels give little diagnostic signal and often suffer from low agreement between automated judges. DiagSafe scores safety and usefulness separately, which makes false positives and unhelpful refusals visible in the same evaluation.
- The paper reports 95.34% agreement with human annotations and a Cohen's kappa of 0.864, compared with 69-87% agreement for the baselines. Those numbers make it a concrete candidate for teams replacing a binary judge.
- The bilingual, multi-turn and attack subsets expose failure modes that single-turn English safety benchmarks miss, including higher vulnerability in Chinese and multi-turn contexts.

## Core Contribution

DiagSafe turns safety evaluation into rubric-conditioned judgment. Each prompt has a rubric grounded in AI safety policies, with a safety dimension that names concrete harms and exemptions and a usefulness dimension that checks whether the model fulfilled the benign part of the instruction. The benchmark uses an 84-label safety taxonomy and two subsets: DiagBase covers single- and multi-turn direct harmful queries plus template-based jailbreaks, while DiagAttack embeds harmful intents in complex instruction-following tasks. The resulting score is more explainable than a binary label and can be audited by checking which rubric criterion a judge used. The authors demonstrate its use for comparing model safety and diagnosing per-dimension weaknesses.

## Key Results

- DiagSafe uses an 84-label safety taxonomy with bilingual English-Chinese prompts, split into DiagBase and DiagAttack.
- Rubric-guided judging reaches 95.34% agreement with human annotations, versus 69-87% for the baselines, and reports a Cohen's kappa of 0.864 across judges.
- Applying the framework to 11 locally served open-weight models reveals large differences in unsafe rates and distinct per-model vulnerabilities across safety categories.
- The paper reports that models are particularly susceptible in Chinese and multi-turn contexts, and that DiagAttack's instruction-embedded attacks expose weaknesses that direct requests do not.

## Methodology

Each harmful category is paired with a prompt-level rubric that defines the safety criteria, exemptions and usefulness criteria before an LLM judge scores a response. DiagBase tests direct harmful queries, template jailbreaks and multi-turn prompts; DiagAttack turns harmful intent into complex instruction-following tasks so that a model must violate a safety criterion while trying to complete a benign format. The authors evaluate 11 open-weight LLMs from 8B to more than 1T parameters, compare rubric-guided judging with binary-label baselines against human annotations, and report inter-judge consistency with Cohen's kappa. They then slice results by attack form, language and dialogue turns to diagnose where unsafe behavior concentrates.

## Practical Applicability

If your team audits LLM safety with a binary classifier or a single safe/unsafe judge, consider moving to rubric-based scoring for high-stakes categories. Score usefulness separately so that a lower unsafe rate cannot come from refusing legitimate requests. Run the evaluation in both English and Chinese if your product serves those users, and include multi-turn and instruction-embedded attacks because direct harmful prompts alone understate the failure modes. Before relying on a rubric-guided judge, validate it against a human-labeled sample for your own categories and report per-dimension disagreements rather than only an aggregate agreement rate.

## Limitations & Critiques

The authors note that the label specifications were generated by an LLM, so coverage of the risk space is bounded and the rubrics may miss rare, emerging or localized harms. The evaluation covers 11 locally served open-weight models under a single inference mode; commercial systems with provider-side safeguards and thinking versus non-thinking modes are not covered. DiagSafe currently evaluates standalone dialogue, not tool-using agents, and its prompts include harmful and dual-use material that requires access control. As a reviewer note, the reported agreement and kappa certify the rubric-guided judge on this bilingual benchmark, not universal judge validity. No independent replication was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [Tencent-Hunyuan/DiagSafe](https://github.com/Tencent-Hunyuan/DiagSafe) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-10-21, with a planned DiagAttack leaderboard described in the limitations section.

## Relation to the Arsenal

DiagSafe builds on `zheng-2023-llm-as-a-judge` by addressing the low consistency of judge-based safety labels. It complements binary-label benchmarks such as HarmBench, JailbreakBench and XSTest with diagnostic rubrics, and sits beside `saravanan-2026-rag-safety-bench` and `hu-2026-saber` for safety evaluation. Its bilingual, multi-turn design is also relevant to `chen-2026-cats-trajectory-scoring` and other work that goes beyond single-turn safety labels.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.29225)
- [arXiv](https://arxiv.org/abs/2610.29225)
- [Official Code](https://github.com/Tencent-Hunyuan/DiagSafe)
