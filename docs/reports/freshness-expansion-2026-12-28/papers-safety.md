# Research / evaluation-and-safety slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


## Result

- **Assigned folder:** `content/research/evaluation-and-safety/` only
- **Target:** 25 new entries. **Actual:** 25 new entries, all `enrichment_status: draft`, `added_date: "2026-12-28"`, `last_reviewed: "2026-12-28"`, `added_by: repo-maintainer`.
- Every entry is an arXiv paper posted between 2026-12-11 and 2026-12-24, inside the 2026-12-08 to 2026-12-28 window. I fetched the arXiv API metadata and checked each abs page on 2026-12-28. Abstract-level review only; no paper's code or experiments were run.
- I removed three drafts after sibling agents added the same papers in other phases: `fakhreddine-2026-audit-starvation` (duplicate in `agents-and-reasoning`), `kurni-2026-budgeted-policy-leases` (duplicate of `kurni-2026-policy-leases` in `agents-and-reasoning`), and `yao-2026-multilingual-alignment-paradox` (duplicate in `training-and-alignment`). They were replaced with `misra-2026-nonmonotone-best-of-n`, `zhang-2026-v-nerve-verbatim-memorization`, and `swazinna-2026-answer-instability`.
- No existing entries, generated files, scripts, schemas, or other agents' reports were edited. No generation, commit, push, or PR was run.

## Entries

All paths are under `content/research/evaluation-and-safety/`. Primary URL in every row is `https://arxiv.org/abs/<id>`, checked HTTP 200 on 2026-12-28.

| ID | Path | arXiv ID | Window event + date | Verification note |
|---|---|---|---|---|
| `cano-2026-jailbreak-evaluation-sok` | `content/research/evaluation-and-safety/cano-2026-jailbreak-evaluation-sok.md` | 2612.19281 | arXiv posting, 2026-12-11 | SoK review of jailbreak evaluation datasets and scoring; no code link. |
| `dahmani-2026-sycophancy-preferences` | `content/research/evaluation-and-safety/dahmani-2026-sycophancy-preferences.md` | 2612.39894 | arXiv posting, 2026-12-23 | Three studies on sycophancy preference; NeurIPS 2026 BiAlign workshop per comment; no code link. |
| `deng-2026-cross-carrier-composition-attacks` | `content/research/evaluation-and-safety/deng-2026-cross-carrier-composition-attacks.md` | 2612.41397 | arXiv posting, 2026-12-24 | CrossCraft attacks across skills, memory and MCP tools; 50.8% held-out success; no code link. |
| `du-2026-beyond-safety-scores` | `content/research/evaluation-and-safety/du-2026-beyond-safety-scores.md` | 2612.32717 | arXiv posting, 2026-12-20 | Paired-response joint safety/validity protocol; code https://github.com/yucheng-du/beyond-safety-scores verified 200. |
| `fahoum-2026-pruning-awakens-jailbreak` | `content/research/evaluation-and-safety/fahoum-2026-pruning-awakens-jailbreak.md` | 2612.38785 | arXiv posting, 2026-12-23 | PAJ training-free pruning-activated backdoor; EACL 2027 per comment; no code link. |
| `ferrara-2026-bias-self-observation` | `content/research/evaluation-and-safety/ferrara-2026-bias-self-observation.md` | 2612.34280 | arXiv posting, 2026-12-21 | Bias self-report vs external observers; dataset/code https://huggingface.co/datasets/emilioferrara/bias-introspection verified 200. |
| `gallinelli-2026-retrieval-epistemic-drift` | `content/research/evaluation-and-safety/gallinelli-2026-retrieval-epistemic-drift.md` | 2612.34833 | arXiv posting, 2026-12-21 | Retrieval-induced epistemic drift and Shielded RAG; ancillary files noted; no standalone code repo. |
| `lourenco-2026-os-intent-capabilities` | `content/research/evaluation-and-safety/lourenco-2026-os-intent-capabilities.md` | 2612.38895 | arXiv posting, 2026-12-23 | Vision paper on OS-level intent-driven capabilities; AgenticOS workshop; no code link. |
| `ma-2026-typed-effect-metamorphic-testing` | `content/research/evaluation-and-safety/ma-2026-typed-effect-metamorphic-testing.md` | 2612.40396 | arXiv posting, 2026-12-24 | Typed-effect metamorphic testing and SPR; ICSE 2027 per comment; no code link. |
| `mazeika-2026-reckless-self-improvement` | `content/research/evaluation-and-safety/mazeika-2026-reckless-self-improvement.md` | 2612.27214 | arXiv posting, 2026-12-16 | Evaluations of AI risk-taking in AI development; code/data https://reckless-self-improvement.ai verified 200. |
| `misra-2026-nonmonotone-best-of-n` | `content/research/evaluation-and-safety/misra-2026-nonmonotone-best-of-n.md` | 2612.37479 | arXiv posting, 2026-12-22 | Best-of-N turning points under reward misalignment; no code link. Replacement for duplicate Fakhreddine draft. |
| `miyazato-2026-fleet-linear-probes` | `content/research/evaluation-and-safety/miyazato-2026-fleet-linear-probes.md` | 2612.34542 | arXiv posting, 2026-12-21 | FLEET on-the-fly linear-probe ensemble for hallucination detection; no code link. |
| `ni-2026-linear-deception-probes` | `content/research/evaluation-and-safety/ni-2026-linear-deception-probes.md` | 2612.36358 | arXiv posting, 2026-12-22 | Linear deception probes detect persona/instruction framing; matched-difference probe; no code link. |
| `politis-2026-self-persisting-prompt-injection` | `content/research/evaluation-and-safety/politis-2026-self-persisting-prompt-injection.md` | 2612.36131 | arXiv posting, 2026-12-22 | Prompt injection surviving suffix-cache reuse; 31 GPU experiments; no code link. |
| `sagtani-2026-compression-tax` | `content/research/evaluation-and-safety/sagtani-2026-compression-tax.md` | 2612.24159 | arXiv posting, 2026-12-15 | Safety/fairness audit of BF16/INT8/NF4 quantization; no code link. |
| `saxena-2026-cross-lingual-refusal` | `content/research/evaluation-and-safety/saxena-2026-cross-lingual-refusal.md` | 2612.35721 | arXiv posting, 2026-12-21 | English/Hindi refusal categories and internal refusal signals; code/data https://github.com/mayank26saxena/crosslingual-safety verified 200. |
| `shu-2026-reason-judge-act` | `content/research/evaluation-and-safety/shu-2026-reason-judge-act.md` | 2612.38635 | arXiv posting, 2026-12-23 | Reason-Judge-Act discernment training; code/checkpoints https://github.com/JunyiShu/RJA verified 200; ICLR 2027 per comment. |
| `sokol-2026-auditing-denied-behaviors` | `content/research/evaluation-and-safety/sokol-2026-auditing-denied-behaviors.md` | 2612.39708 | arXiv posting, 2026-12-23 | Black-box statement-likelihood audit; OSF preregistrations/data/code https://osf.io/e74jn/ verified 200. |
| `spisar-2026-anti-scheming-clauses` | `content/research/evaluation-and-safety/spisar-2026-anti-scheming-clauses.md` | 2612.38902 | arXiv posting, 2026-12-23 | Clause ablation on ImpossibleBench; code/data https://github.com/msyvr/pants-on-fire-eval verified 200. |
| `swazinna-2026-answer-instability` | `content/research/evaluation-and-safety/swazinna-2026-answer-instability.md` | 2612.39664 | arXiv posting, 2026-12-23 | Accuracy vs answer instability across six models/five benchmarks; no code link. Replacement for duplicate Yao draft. |
| `thakur-2026-shared-judge-divergence` | `content/research/evaluation-and-safety/thakur-2026-shared-judge-divergence.md` | 2612.36354 | arXiv posting, 2026-12-22 | Shared Judge Divergence Percentage for judge panels; no code link. |
| `wang-2026-phantommail` | `content/research/evaluation-and-safety/wang-2026-phantommail.md` | 2612.32569 | arXiv posting, 2026-12-19 | Instruction-free email assistant attacks via hidden HTML and impostor replies; no code link. |
| `wen-2026-reasoning-safety-adversarial-inference` | `content/research/evaluation-and-safety/wen-2026-reasoning-safety-adversarial-inference.md` | 2612.39218 | arXiv posting, 2026-12-23 | Stage-wise study of structured reasoning and Best-of-N safety; no code link. |
| `xu-2026-ask2attack` | `content/research/evaluation-and-safety/xu-2026-ask2attack.md` | 2612.40575 | arXiv posting, 2026-12-24 | Tool-description attack using self-reported preferences; 72.8% success; no code link. |
| `zhang-2026-v-nerve-verbatim-memorization` | `content/research/evaluation-and-safety/zhang-2026-v-nerve-verbatim-memorization.md` | 2612.36559 | arXiv posting, 2026-12-22 | V-NERVE single-neuron intervention for verbatim memorization; no code link. Replacement for duplicate Kurni draft. |

## Rejected or deferred candidates

- `2612.41276` **Audit Starvation** — removed as a duplicate after a sibling agent added it to `content/research/agents-and-reasoning/`.
- `2612.41317` **Budgeted Policy Leases** — removed as a duplicate after a sibling agent added `kurni-2026-policy-leases` to `content/research/agents-and-reasoning/`.
- `2612.36379` **The Multilingual Alignment Paradox** — removed as a duplicate after a sibling agent added it to `content/research/training-and-alignment/`.
- `2612.41450` **RSIBench**, `2612.40707` **BenchSage**, `2612.38423` **IndicDetX**, `2612.40053` **Iris Safety Evaluations**, `2612.32716` **AuditTraceBench**, `2612.34327` **BadPhoneAgent**, and `2612.29325` **Negotiation-Based Attacks (CI-Challenge)** — deferred because the benchmark or leaderboard is the main artifact and the benchmarks slice owns that vertical; `2612.41450` was already added there by a sibling.
- Other candidates were dropped by the scope filter (medical/clinical, finance, robotics, vision/audio, privacy-specific hardware and non-LLM domains) or were out of the 2026-12-08 to 2026-12-28 window. Papers already present in `/tmp/all-existing-urls.txt` were excluded before selection.
- No candidate was admitted on a dead primary URL. `2612.41317` and `2612.41276` passed the content bar but were removed only for sibling duplication.

## Validation

Run from the repository root on 2026-12-28 against the shared working tree:

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed; 2,451 content entries. Zero findings on the 25 files (pre-existing tool warnings elsewhere). |
| `node scripts/validate-taxonomy.js` | 1 | Zero findings on the 25 files. Global exit 1 came from `content/benchmarks/safety/iris-safety-evals.md` and `latentrisk-ja.md` using an undeclared `safety` tag. |
| `node scripts/validate-structure.js` | 0 | Passed; 2,451 entries. |
| `node scripts/validate-internal-links.js` | 0 | Passed; 2,547 files and 13,229 relative links. |
| `node scripts/check-duplicates.js` | 0 | Passed after removing the three sibling duplicates. |
| `node scripts/validate-paths.js` | 0 | Passed. |
| `node scripts/validate-references.js` | 0 | Passed; only unrelated legacy warnings on other files. |
| `node scripts/validate-editorial-quality.js --all` | 0 | 425 baseline findings suppressed; 0 new findings. |
| Custom slice checks | 0 | 25 files; each required research section at least 160 characters; every `Limitations & Critiques` section is not shorter than `Key Results`; `tldr` ≤ 280 and `key_contribution` ≤ 400 characters. |
| External URL check | 0 | 57 unique URLs across the 25 files; all returned HTTP 200 or 206 after one retry per URL. |
| Duplicate arXiv scan | 0 | No remaining `arxiv.org/abs/<id>` reference for the 25 entries outside their own file. |

Fixes during validation: replaced undeclared `safety` and `user-satisfaction` tags with declared tags; added method/dataset/judge/benchmark terms to four entries flagged by the editorial gate; expanded all limitations sections that were shorter than their key-results sections; removed three duplicate drafts and added three replacements.

## Flags for the coordinator

- `TAXONOMY.md` has no `safety` tag in the Tag Taxonomy, although existing and newly added safety entries use it elsewhere. This slice used `guardrails`, `alignment` and `security` instead; the coordinator should decide whether to fix the other slices or add a declared tag.
- Acceptance venues are recorded in Overview/notes only; `venue` is `arxiv-preprint` for all 25 because proceedings pages were not fetched. Accepted venues mentioned in arXiv comments: ICSE 2027 (`ma`), ICLR 2027 (`shu`), EACL 2027 (`fahoum`), NeurIPS 2026 BiAlign workshop (`dahmani`), AgenticOS workshop (`lourenco`), and the AAAI 2027 MultiRobust workshop for the removed Fakhreddine duplicate.
- Seven entries have official code/data links; all seven were live on 2026-12-28. No independent reproduction was identified for any of the 25 papers as of that date.
- Every entry is `draft` pending maintainer review beyond the abstract-level check.
