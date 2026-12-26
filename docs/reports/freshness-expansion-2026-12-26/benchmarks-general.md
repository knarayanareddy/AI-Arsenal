# Benchmarks — general-llm and evaluation-methods slice (2026-12-26)

Owner: `benchmarks-general` (slice of the benchmarks vertical).

## Target and result

- Target: 25 new benchmark entries across `content/benchmarks/general-llm/` and `content/benchmarks/evaluation-methods/`.
- Actual: **25 new entries** — 17 in `general-llm`, 8 in `evaluation-methods`.
- All are `enrichment_status: draft`, `last_reviewed: 2026-12-26`, with no edits to existing content, generated files, scripts, schemas, or other agents' files.

## Entries

| ID | Path | Primary URL | Verification note |
|---|---|---|---|
| `bbeh` | `content/benchmarks/general-llm/bbeh.md` | https://github.com/google-deepmind/bbeh | GitHub README/leaderboard, HF `BBEH/bbeh`, ACL 2025 and arXiv:2502.19187 verified; counts 4,520 and mini 460. |
| `zebra-logic` | `content/benchmarks/general-llm/zebra-logic.md` | https://huggingface.co/datasets/WildEval/ZebraLogic | HF dataset, allenai Space, ICML 2025 page and arXiv:2502.01100 verified; 1,000 puzzles. |
| `global-mmlu` | `content/benchmarks/general-llm/global-mmlu.md` | https://huggingface.co/datasets/CohereLabs/Global-MMLU | HF dataset card, ACL 2025 paper and arXiv:2412.03304 verified; 42 languages, 589,764 test rows. |
| `mmlu-prox` | `content/benchmarks/general-llm/mmlu-prox.md` | https://huggingface.co/datasets/li-lab/MMLU-ProX | HF Full/Lite cards, project page, GitHub and arXiv:2503.10497 verified; 29 languages, 11,829 per language. |
| `facts-grounding` | `content/benchmarks/general-llm/facts-grounding.md` | https://huggingface.co/datasets/google/FACTS-grounding-public | HF public split, Kaggle leaderboard, DeepMind PDF and arXiv:2501.03200 verified; 860 public / 859 private. |
| `nolima` | `content/benchmarks/general-llm/nolima.md` | https://huggingface.co/datasets/amodaresi/NoLiMa | HF dataset, GitHub results table, ICML 2025 page and arXiv:2502.05167 verified; 58 pairs. |
| `babilong` | `content/benchmarks/general-llm/babilong.md` | https://huggingface.co/datasets/RMT-team/babilong | HF dataset, GitHub, Space, NeurIPS 2024 paper and arXiv:2406.10149 verified; 20 tasks, 0K–1M configs. |
| `c-eval` | `content/benchmarks/general-llm/c-eval.md` | https://huggingface.co/datasets/ceval/ceval-exam | GitHub README (frozen leaderboard table), HF card and arXiv:2305.08322 verified; site unreachable. |
| `agieval` | `content/benchmarks/general-llm/agieval.md` | https://github.com/ruixiangcui/AGIEval/tree/main/data/v1_1 | GitHub README/v1.1 data and arXiv:2304.06364 verified; 20 tasks, v1.1 single-answer change. |
| `musr` | `content/benchmarks/general-llm/musr.md` | https://huggingface.co/datasets/OpenEvals/MuSR | HF dataset counts, GitHub repo, ICLR 2024 and arXiv:2310.16049 verified; 756 examples. |
| `mmlu-cf` | `content/benchmarks/general-llm/mmlu-cf.md` | https://huggingface.co/datasets/microsoft/MMLU-CF | HF card, GitHub, project page, ACL 2025 and arXiv:2412.15194 verified; 10k public validation / 10k closed test. |
| `multi-if` | `content/benchmarks/general-llm/multi-if.md` | https://huggingface.co/datasets/facebook/Multi-IF | HF dataset, GitHub, arXiv:2410.15553 verified; 4,501 three-turn conversations in 8 languages. |
| `followbench` | `content/benchmarks/general-llm/followbench.md` | https://huggingface.co/datasets/YuxinJiang/FollowBench | HF dataset, GitHub leaderboard, ACL 2024 and arXiv:2310.20410 verified; 820 instructions, five levels. |
| `complexbench` | `content/benchmarks/general-llm/complexbench.md` | https://github.com/thu-coai/ComplexBench | GitHub repo/data, NeurIPS 2024 paper and arXiv:2407.03978 verified; 1,150 instructions, 4 composition types. |
| `olympiadbench` | `content/benchmarks/general-llm/olympiadbench.md` | https://huggingface.co/datasets/Hothan/OlympiadBench | HF dataset, GitHub leaderboard, ACL 2024 and arXiv:2402.14008 verified; 8,476 problems. |
| `lab-bench` | `content/benchmarks/general-llm/lab-bench.md` | https://huggingface.co/datasets/futurehouse/lab-bench | HF dataset, GitHub, FutureHouse announcement and arXiv:2407.10362 verified; 2,457 total, 1,967 public. |
| `arc-agi-3` | `content/benchmarks/general-llm/arc-agi-3.md` | https://arcprize.org/tasks?v=3 | ARC Prize page/FAQ, leaderboard, technical report, docs and Agents repo verified; 135 environments. |
| `agentjudgebench` | `content/benchmarks/evaluation-methods/agentjudgebench.md` | https://huggingface.co/datasets/ServiceNow-AI/AgentJudgeBench | HF dataset, SyGra docs, ACL Anthology EMNLP 2026 and arXiv:2608.26623 verified; 3,808 records. |
| `longjudgebench` | `content/benchmarks/evaluation-methods/longjudgebench.md` | https://github.com/cjj826/LongJudgeBench | GitHub stats, ACL Anthology EMNLP 2026 and arXiv:2606.01629 verified; 1,944 instances. |
| `babeljudge` | `content/benchmarks/evaluation-methods/babeljudge.md` | https://github.com/Shreyaskc/BabelJudge | GitHub repo and arXiv:2606.22329/HTML verified; four languages, metric definitions. |
| `benchleaking` | `content/benchmarks/evaluation-methods/benchleaking.md` | https://github.com/GAIR-NLP/Benchleaking | GitHub repo/matching docs and arXiv:2611.21315/HTML verified; 20 benchmarks, four base models. |
| `mt-bench-101` | `content/benchmarks/evaluation-methods/mt-bench-101.md` | https://github.com/mtbench101/mt-bench-101 | GitHub data/README, ACL 2024 paper and arXiv:2402.14762 verified; 1,388 dialogues, 4,208 turns. |
| `contextualjudgebench` | `content/benchmarks/evaluation-methods/contextualjudgebench.md` | https://huggingface.co/datasets/Salesforce/ContextualJudgeBench | HF dataset, GitHub, ACL 2025 and arXiv:2503.15620 verified; 2,000 pairs, 8 splits. |
| `justrank` | `content/benchmarks/evaluation-methods/justrank.md` | https://huggingface.co/datasets/ibm-research/justrank_judge_scores | HF dataset, IBM leaderboard Space, ACL 2025 and arXiv:2412.09569 verified; 63 systems, ~1.5M scores. |
| `mcjudgebench` | `content/benchmarks/evaluation-methods/mcjudgebench.md` | https://huggingface.co/datasets/jaelly/MCJudgeBench | HF dataset, ACL Anthology GEM 2026 and arXiv:2605.03858 verified; paper 141 / expanded 219 instances. |

## Verification and checks

Every entry has a live primary source; 95 unique URLs extracted from the 25 files returned HTTP 200 on 2026-12-26 with a browser user agent. All claims about counts, protocols, metrics and limitations come from the official dataset cards, papers, repositories or leaderboards listed in the entry. No hands-on benchmark runs were performed.

Commands run on the shared tree:

- `node scripts/validate-schema.js` — exit 0; 2,142 entries; no findings on these 25 files.
- `node scripts/validate-taxonomy.js` — exit 0 after removing undeclared tags (`multilingual`, `instruction-following`, `knowledge`); 2,142 entries.
- `node scripts/validate-structure.js` — exit 0; all 25 files have the required benchmark headings in order.
- `node scripts/validate-editorial-quality.js --all` — exit 0; 454 findings, all suppressed by the existing baseline; no new findings.
- `node scripts/check-duplicates.js` — exit 0.
- `node scripts/validate-paths.js` — exit 0.
- `node scripts/validate-references.js` — exit 0; one warning on `c-eval` because it is `deprecated` and benchmark schema has no `alternatives` field; one unrelated related-tips cycle warning.
- `node scripts/validate-internal-links.js` — exit 1 on the shared tree because of another agent's in-progress file (`content/benchmarks/agents/owe-bench.md` links to missing `./core-bench.md`). No finding on any of these 25 files; all Related Benchmarks links resolve.

## Rejected / deferred candidates

| Candidate | Reason |
|---|---|
| SciBench | Paper reports 869 problems while the current public JSON files hold fewer; benchmark version and denominator are ambiguous without a deeper audit. Deferred. |
| PromptBench | Repository now lives under `microsoftarchive/promptbench`; older adversarial-prompt benchmark with archival signals. Deferred rather than updating a weak active claim. |
| CritPt v1 | Epoch AI review reports audit findings in at least 20% of challenges; v2 is active and revised, so the version story needs a full review before admission. Deferred. |
| HELM | Existing research entry `helm` already covers the paper; no distinct benchmark entry gap established. Deferred to avoid umbrella duplication. |
| BIG-bench | Superseded for current use by BBH and BBEH; added BBEH instead. |
| MMLU-ProX leaderboard | Official project page still marks the leaderboard "coming soon"; entry is included with the project page as the leaderboard link and the limitation stated in known issues. |

## Coordinator notes

- The benchmark schema sets `additionalProperties: false` and does not define `added_date` or `added_by`. The shared brief asked for both, but adding them would fail schema validation, so the 25 entries carry `last_reviewed: 2026-12-26` and `enrichment_status: draft` only.
- `TAXONOMY.md` declares `contaminated` under Benchmark Status, but `validate-taxonomy.js` checks benchmark `status` against the global Status Values set; choosing `contaminated` for C-Eval failed taxonomy. The entry uses `deprecated`, which is accurate for a frozen leaderboard and public test labels, and produces only a non-fatal reference warning.
- `cevalbenchmark.com` was unreachable from this environment on 2026-12-26; C-Eval links the GitHub README's frozen leaderboard table instead of the official site.
