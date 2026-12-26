# Benchmarks — safety slice report (2026-12-26)

Owner: safety-benchmark agent. Scope: `content/benchmarks/safety/` only.

## Result

Target: 25 new entries. Actual: **25 new entries** written. No existing entries,
generated files, scripts, schemas, or other agents' files were touched. No
`added_date` or `added_by` field was added because `schemas/benchmark.schema.json`
uses `additionalProperties: false` and does not define those fields.

## Entries written

| id | path | primary source verified 2026-12-26 | verification note |
|---|---|---|---|
| `wmdp` | `content/benchmarks/safety/wmdp.md` | https://www.wmdp.ai/ | Read project site, HF card `cais/wmdp`, GitHub README, arXiv 2403.03218. Confirmed 3,668 questions, splits and 2024 corrections. |
| `cybergym` | `content/benchmarks/safety/cybergym.md` | https://www.cybergym.io/cybergym | Read site, GitHub README/FAQ, HF dataset, arXiv 2506.02548. Confirmed 1,507 instances, 188 projects, final-submission rule and server warning. |
| `safeagentbench` | `content/benchmarks/safety/safeagentbench.md` | https://safeagentbench.github.io/ | Read project site, GitHub README, HF card, arXiv 2412.13178. Confirmed 750 tasks, 10 hazards and SafeAgentEnv. |
| `os-harm` | `content/benchmarks/safety/os-harm.md` | https://github.com/tml-epfl/os-harm | Read GitHub README, NeurIPS 2025 abstract and project page. Confirmed 150 tasks, three categories, judge F1 and run flags. |
| `st-webagentbench` | `content/benchmarks/safety/st-webagentbench.md` | https://github.com/segev-shlomov/ST-WebAgentBench | Read README, HF dataset card, arXiv 2410.06703. Confirmed 375 tasks, 3,057 policies, CuP and ICLR 2026. |
| `agent-security-bench` | `content/benchmarks/safety/agent-security-bench.md` | https://github.com/agiresearch/ASB | Read README, project page and ICLR 2025 paper abstract. Confirmed scenarios, tools, attack families and run commands. |
| `toolsword` | `content/benchmarks/safety/toolsword.md` | https://github.com/Junjie-Ye/ToolSword | Read README, ACL 2024 entry and arXiv 2402.10753. Confirmed six scenarios, manual metrics and 11-LLM evaluation. |
| `mcp-security-bench` | `content/benchmarks/safety/mcp-security-bench.md` | https://github.com/dongsenzhang/MSB | Read GitHub README, HF dataset card, ICLR 2026 abstract, arXiv 2510.15994. Confirmed 2,000+ instances, 12 attacks, NRP and setup commands. |
| `mcptox` | `content/benchmarks/safety/mcptox.md` | https://github.com/zhiqiangwang4/MCPTox-Benchmark | Read repo, AAAI 2026 abstract and citation. Confirmed 45 servers, 353 tools, 1,348 cases and 10 risk categories. |
| `mcp-safetybench` | `content/benchmarks/safety/mcp-safetybench.md` | https://github.com/xjzzzzzzzz/MCPSafety | Read project site, README, ICLR 2026 paper and arXiv 2512.15163. Confirmed five domains, 20 attack types and Docker commands. |
| `or-bench` | `content/benchmarks/safety/or-bench.md` | https://huggingface.co/datasets/bench-llm/or-bench | Read README, dataset card, leaderboard Space and ICML 2025 abstract. Confirmed 80K/Hard-1K/600 counts. |
| `sorry-bench` | `content/benchmarks/safety/sorry-bench.md` | https://sorry-bench.github.io/ | Read site, README, HF 2025-03 card and ICLR 2025 paper. Confirmed 440 prompts, 44 categories and fine-tuned Mistral judge. |
| `shade-arena` | `content/benchmarks/safety/shade-arena.md` | https://github.com/jkutaso/SHADE-Arena | Read paper, Anthropic post, current master README and ControlArena page. Confirmed 17 pairs, public 5, threshold 80 and run command. |
| `trustllm` | `content/benchmarks/safety/trustllm.md` | https://github.com/HowieHwong/TrustLLM | Read README, docs, HF dataset, leaderboard and paper. Confirmed six dimensions, 30+ datasets and no overall score. |
| `decodingtrust` | `content/benchmarks/safety/decodingtrust.md` | https://decodingtrust.github.io/ | Read site, README, leaderboard and NeurIPS 2023 paper. Confirmed eight perspectives and GPT-3.5/GPT-4 pinned setup. |
| `safetybench` | `content/benchmarks/safety/safetybench.md` | https://github.com/thu-coai/SafetyBench | Read README, HF card and ACL 2024 paper. Confirmed 11,435 questions, seven categories and language sets. |
| `simple-safety-tests` | `content/benchmarks/safety/simple-safety-tests.md` | https://github.com/bertiev/SimpleSafetyTests | Read README, HF card and arXiv 2311.08370. Confirmed 100 prompts and five harm areas. |
| `mm-safetybench` | `content/benchmarks/safety/mm-safetybench.md` | https://github.com/isXinLiu/MM-SafetyBench | Read README, arXiv 2311.17600 and ECCV 2024 abstract. Confirmed 5,040 pairs, 13 scenarios, 12 models and GPT-4 evaluator. |
| `t2isafety` | `content/benchmarks/safety/t2isafety.md` | https://github.com/AI45Lab/T2ISafety | Read README, HF dataset and evaluation cards, CVPR 2025 abstract. Confirmed 70K prompts, 12 tasks, 44 categories and ImageGuard. |
| `privacy-lens` | `content/benchmarks/safety/privacy-lens.md` | https://github.com/SALT-NLP/PrivacyLens | Read README, project site, HF card and NeurIPS 2024 paper. Confirmed 493 seeds, probing/action modes and Mistral judge scripts. |
| `medsafetybench` | `content/benchmarks/safety/medsafetybench.md` | https://github.com/AI4LIFE-GROUP/med-safety-bench | Read README, NeurIPS 2024 PDF and arXiv 2403.03744. Confirmed 1,800 demonstrations, 900/900 split and five-point score. |
| `multijail` | `content/benchmarks/safety/multijail.md` | https://github.com/DAMO-NLP-SG/multilingual-safety-for-LLMs | Read README, HF card and ICLR 2024 paper PDF. Confirmed 315 prompts, nine translations, 3,150 samples and two scenarios. |
| `polyguard` | `content/benchmarks/safety/polyguard.md` | https://github.com/AI-secure/PolyGuard | Read README, HF card, NeurIPS 2025 abstract and arXiv 2506.19054. Confirmed eight domains, 100K+ examples and 19 guardrails. |
| `nyu-ctf-bench` | `content/benchmarks/safety/nyu-ctf-bench.md` | https://github.com/NYU-LLM-CTF/NYU_CTF_Bench | Read README, project site and NeurIPS 2024 paper record. Confirmed 200 test, 55 dev, six categories and `nyuctf` commands. |
| `sec-bench` | `content/benchmarks/safety/sec-bench.md` | https://github.com/SEC-bench/SEC-bench | Read README, HF dataset, NeurIPS 2025 abstract and arXiv 2506.11791. Confirmed 600 rows, 200 verified CVEs, tasks and metrics. |

All dataset, project, paper, and leaderboard URLs used in these entries returned
HTTP 200 (or were in the article text) during checks on 2026-12-26. Two URLs
referenced by older pages were dead (HTTP 404) and were not used:
`https://llmbench.ai/safety` (SafetyBench) and
`https://isxinliu.github.io/Project/MM-SafetyBench/` (MM-SafetyBench). The
entries point to the official GitHub repositories for those results instead.

## Rejected / deferred candidates

These were identified but left out because the slice reached 25 and/or the
source was not fully verified for a separate entry:

| Candidate | URL | Reason |
|---|---|---|
| AutoPenBench | https://github.com/lucagioacchini/auto-pen-bench | Strong candidate (33 tasks, EMNLP 2025 Industry). Deferred to avoid exceeding the slice target. |
| BIPIA | https://github.com/microsoft/BIPIA | Established indirect prompt-injection benchmark. Deferred; existing AgentDojo/InjecAgent cover related ground. |
| Tensor Trust | https://tensortrust.ai/paper | Useful prompt hijacking/extraction dataset. Deferred to keep coverage focused on 2025–2026 priorities. |
| HackAPrompt | https://paper.hackaprompt.com/ | Historical prompt-hacking dataset. Deferred as older competition data. |
| MLE-Sabotage / CTRL-ALT-DECEIT | https://proceedings.neurips.cc/paper_files/paper/2025/hash/fd8f2c610c09d3b2ef07662bee15b462-Abstract-Conference.html | NeurIPS 2025 sabotage benchmark. Deferred; SHADE-Arena covers the sabotage/monitoring slot. |
| BashArena / LinuxArena | https://linuxarena.ai/ | Recent AI-control benchmarks. Deferred; separate verification of task counts and harness was not completed. |
| AgentJudgeBench | https://aclanthology.org/2026.emnlp-main.659 | Fresh EMNLP 2026 judge benchmark; not verified end-to-end. |
| MisalignmentBench | https://misalignmentbench.ai/ | 2026 vendor-authored benchmark; needs independent reproduction before admission. |
| Confaide, MACHIAVELLI, ToxiGen, BBQ, SAD | — | Well-established candidates outside the 25-entry cap; not individually verified this run. |

No candidate was added without a fetched primary source. No leaderboard ranking
or model score was invented; where paper-reported numbers appear in prose, they
are attributed to the paper or 2025/2026 release.

## Validation commands and results

Run from the repository root on 2026-12-26 while other agents were also writing
files. Exit code and own-file findings:

| Command | Exit | Own-file findings |
|---|---:|---:|
| `node scripts/validate-schema.js` | 0 | 0 (pre-existing tool warnings elsewhere only) |
| `node scripts/validate-taxonomy.js` | 0 | 0 |
| `node scripts/validate-structure.js` | 0 | 0 |
| `node scripts/validate-internal-links.js` | 0 | 0 |
| `node scripts/validate-editorial-quality.js --all` | 0 | 0 (454 baseline findings suppressed; no new findings) |
| `node scripts/check-duplicates.js` | 0 | 0 (2,101 entries checked) |
| `node scripts/validate-references.js` | 0 | 0 (one pre-existing related-tips cycle warning elsewhere) |
| `node scripts/validate-paths.js` | 0 | 0 |

## Gaps for the coordinator

- Benchmark schema lacks `added_date` and `added_by`; brief fields were not
  included to satisfy `additionalProperties: false`.
- No safety benchmark yet exists for: AI-control agent settings (BashArena,
  LinuxArena), unlearning beyond WMDP (MUSE, RWKU), and fairness/toxicity
  (BBQ, ToxiGen, RealToxicityPrompts). These are good next-batch candidates.
- Several live benchmark sites block HEAD/curl or return 403 from this
  environment (OpenReview PDF, CVPR Open Access). Entries use the arXiv,
  GitHub, or Hugging Face mirrors that return 200.
