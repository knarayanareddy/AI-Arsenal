# Benchmarks slice report — multimodal and retrieval-rag

Run date: 2026-12-26. Owner slice: `content/benchmarks/multimodal/` and
`content/benchmarks/retrieval-rag/`. Shared rules:
`docs/reports/freshness-expansion-2026-12-26/README.md`.

## Result

**25 new benchmark entries** (target 25): **14 multimodal** and **11 retrieval-rag**.
Folder counts: multimodal moves from 17 to 31 content entries; retrieval-rag moves
from 15 to 26 content entries. No existing entries were edited, and no other content
folders were touched.

All 25 entries are `enrichment_status: draft`, `last_reviewed: "2026-12-26"`, and carry
a source-verification note in `enrichment_notes`. The benchmark schema does not allow
`added_date` or `added_by` (`additionalProperties: false`), so those brief fields were
omitted to keep entries valid; `last_reviewed` and `enrichment_status` are present.

## Created entries

| ID | Path | Primary / leaderboard URL | Verification note |
|---|---|---|---|
| `mme` | `content/benchmarks/multimodal/mme.md` | https://mme-benchmark.github.io/home_page.html | Project page, arXiv:2306.13394, NeurIPS 2025 paper, official Evaluation repo; 14 subtasks and acc/acc+ protocol checked. |
| `mme-realworld` | `content/benchmarks/multimodal/mme-realworld.md` | https://mme-realworld.github.io/home_page.html | GitHub, HF dataset, arXiv:2408.13257, ICLR 2025 paper; 13,366 images / 29,429 QA / 43 subtasks / 5 scenarios checked. |
| `mm-vet` | `content/benchmarks/multimodal/mm-vet.md` | https://github.com/yuweihao/MM-Vet | GitHub, HF dataset `whyu/mm-vet`, evaluator Space, ICML 2024 page; 218 v1 examples and LLM-judge protocol checked. |
| `mmt-bench` | `content/benchmarks/multimodal/mmt-bench.md` | https://mmt-bench.github.io/ | Project page, Quickstart, HF dataset, EvalAI overview, arXiv:2404.16006, ICML 2024 page; 31,325 questions / 32 meta-tasks checked. |
| `mega-bench` | `content/benchmarks/multimodal/mega-bench.md` | https://tiger-ai-lab.github.io/MEGA-Bench/ | Project page, GitHub, HF dataset and leaderboard Space, ICLR 2025 paper; 505 tasks / 45 metrics / core 440 + open 65 checked. |
| `muirbench` | `content/benchmarks/multimodal/muirbench.md` | https://muirbench.github.io/ | Project page, GitHub, HF dataset, ICLR 2025 paper; 11,264 images / 2,600 questions / 12 tasks / paired unanswerable variants checked. |
| `ocrbench-v2` | `content/benchmarks/multimodal/ocrbench-v2.md` | https://99franklin.github.io/ocrbench_v2/ | v2.2 GitHub README, HF dataset, leaderboard, legacy page, arXiv:2501.00321, NeurIPS 2025 paper; v2.2 3,027 samples / 2,605 public / 422 private and judge note checked. |
| `omnidocbench` | `content/benchmarks/multimodal/omnidocbench.md` | https://github.com/opendatalab/OmniDocBench | GitHub, HF dataset, OpenDataLab site, CVPR 2025 paper, arXiv:2412.07626; v1.6 1,651 pages and text/table/formula metrics checked. |
| `charxiv` | `content/benchmarks/multimodal/charxiv.md` | https://charxiv.github.io/ | Project page, GitHub, HF dataset, NeurIPS 2024 paper, arXiv:2406.18521; 2,323 charts / 1,000 val / 5,000 val questions checked. |
| `math-vision` | `content/benchmarks/multimodal/math-vision.md` | https://mathllm.github.io/mathvision/ | Project page, GitHub, HF dataset, NeurIPS 2024 paper, arXiv:2402.14804; 3,040 problems / 16 subjects / 5 levels / testmini 304 checked. |
| `vbench` | `content/benchmarks/multimodal/vbench.md` | https://huggingface.co/spaces/Vchitect/VBench_Leaderboard | GitHub, HF leaderboard and sampled-video dataset, CVPR 2024 paper, PyPI page; 16 dimensions and VBench-2.0 separation checked. |
| `mlvu` | `content/benchmarks/multimodal/mlvu.md` | https://github.com/JUNJIE99/MLVU | GitHub README and eval README, HF dataset cards, CVPR 2025 paper, arXiv:2406.04264; 3,102 questions (2,593 dev / 509 test) and 2025 test update checked. |
| `visualwebbench` | `content/benchmarks/multimodal/visualwebbench.md` | https://visualwebbench.github.io/ | GitHub, HF dataset, COLM 2024 paper, arXiv:2404.05955; 1.5K instances / 139 sites / 7 tasks checked. |
| `tempcompass` | `content/benchmarks/multimodal/tempcompass.md` | https://github.com/llyx97/TempCompass | GitHub, HF dataset and leaderboard Space, ACL 2024 Findings paper, arXiv:2403.00476; 410 videos / 5 temporal aspects / 4 task formats checked. |
| `miracl` | `content/benchmarks/retrieval-rag/miracl.md` | https://eval.ai/web/challenges/challenge-page/1881/leaderboard | GitHub, project page, HF topics/qrels cards, EvalAI page, arXiv:2210.09984, Pyserini reproduction commands; 18 languages / 16 public / nDCG@10 checked. |
| `lotte` | `content/benchmarks/retrieval-rag/lotte.md` | https://github.com/stanford-futuredata/ColBERT/blob/main/LoTTE.md | LoTTE.md, official script CLI arguments, HF dataset card, arXiv:2112.01488; 12 topics / Success@k / disjoint dev-test corpora checked. |
| `hotpotqa` | `content/benchmarks/retrieval-rag/hotpotqa.md` | https://hotpotqa.github.io/ | Project page, GitHub README and evaluator, HF dataset, ACL paper, arXiv:1809.09600; 113k QA / distractor-fullwiki / EM-F1 metrics checked. |
| `musique` | `content/benchmarks/retrieval-rag/musique.md` | https://github.com/StonyBrookNLP/musique | GitHub README and eval script, TACL metadata, arXiv:2108.00573; 2-4 hop / 20-paragraph contexts / Ans and Full variants checked. |
| `followir` | `content/benchmarks/retrieval-rag/followir.md` | https://leaderboard.mteb.org/benchmark/FollowIR | GitHub README, MTEB leaderboard, NAACL 2025 paper, arXiv:2403.15246, MTEB task code; three TREC collections / p-MRR checked. |
| `coir` | `content/benchmarks/retrieval-rag/coir.md` | https://archersama.github.io/coir/ | GitHub README (install and usage), HF organization, CoIR leaderboard, ACL 2025 paper, arXiv:2407.02883; 10 datasets / 8 subtasks / license caveat checked. |
| `locomo` | `content/benchmarks/retrieval-rag/locomo.md` | https://snap-research.github.io/locomo/ | GitHub README and scripts, project page, ACL 2024 paper, arXiv:2402.17753; 10 conversations / QA categories / "coming soon" tasks checked. |
| `longmemeval` | `content/benchmarks/retrieval-rag/longmemeval.md` | https://xiaowu0162.github.io/long-mem-eval | GitHub README (data and eval commands), project page, HF cleaned dataset, ICLR 2025 paper, arXiv:2410.10813; 500 questions / 7 types / oracle-S-M settings checked. |
| `ragbench` | `content/benchmarks/retrieval-rag/ragbench.md` | https://huggingface.co/datasets/galileo-ai/ragbench | GitHub README and baseline command, HF dataset card, arXiv:2407.11005; 12 subsets / ~100k examples / TRACe metrics checked. |
| `mtrag` | `content/benchmarks/retrieval-rag/mtrag.md` | https://github.com/IBM/mt-rag-benchmark | GitHub README and evaluation README, MTRAGEval portal, TACL 2025 metadata, arXiv:2501.03468; 110 conversations / 842 tasks / 4 domains / task modes checked. |
| `faithbench` | `content/benchmarks/retrieval-rag/faithbench.md` | https://github.com/vectara/FaithBench | GitHub README, release files, binarize.py, NAACL 2025 paper; 10 summarizers / 8 families / binarization strategies checked. |

## Source and link verification

- Every external URL that appears in the 25 files (135 unique URLs) was fetched on
  2026-12-26 with a browser user agent and returned HTTP 200.
- Publisher pages for three TACL articles (MIT Press) and three CVPR papers
  (openaccess.thecvf.com) returned HTTP 403 to the plain HTTP client. They were not
  kept as links; the entries use the live arXiv records and other official 200 URLs.
- The one 404 found during checking was a guessed `mmmu-pro.github.io` URL, which was
  not used.
- All counts, dataset sizes, metrics, versions, and quoted findings in the entries
  come from the fetched official pages, papers, or dataset cards. No live leaderboard
  rankings or model scores are asserted; no hands-on run was performed.

## Rejected / deferred candidates

| Candidate | Decision | Reason |
|---|---|---|
| `geneval` | Deferred | Well-known but saturated; GenEval 2 (2025/2026) reports benchmark drift, and no clean official live leaderboard was verified. |
| `2wikimultihopqa` | Deferred | Official dataset/evaluation endpoints not verified in this run. |
| `triviaqa` | Deferred | Established but old; no current official leaderboard verified. |
| `popqa`, `asqa`, `qampari` | Deferred | Useful open-domain/multi-answer sets; current official leaderboard endpoints not verified. |
| `kilt` | Deferred | Leaderboard endpoint not verified; older benchmark with ambiguous current maintenance. |
| `saferag` | Deferred | Verified ACL 2025 paper and GitHub; target reached before entry. Worth adding next. |
| `legalbench-rag` | Deferred | Official dataset download is hosted on Dropbox; need a durable official mirror before admission. |
| `babilong` | Deferred | Verified NeurIPS 2024 paper, GitHub, HF leaderboard; target reached. Strong next candidate. |
| `graphrag-bench`, `nolima`, `loogle`, `infinitebench` | Deferred | Not fully verified in this run. |
| `mteb` | Rejected | Existing catalog project `mteb` covers it; avoid duplicate object across verticals. |
| `mm-vet` source PwC leaderboard | Rejected | Papers with Code is a sunset/excluded source; the entry uses the official evaluator and paper results instead. |

## Validation results

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on the shared tree
(other agents' entries were also present):

| Command | Result |
|---|---|
| `node scripts/validate-schema.js` | exit 0 — passed, 2,142 content entries; 0 findings on this slice |
| `node scripts/validate-taxonomy.js` | exit 0 — passed, 2,142 content entries; 0 findings on this slice |
| `node scripts/validate-structure.js` | exit 0 — passed, 2,142 content entries; 0 findings on this slice |
| `node scripts/validate-editorial-quality.js --all` | exit 0 — no new findings (454 baseline findings suppressed); 0 findings on this slice |
| `node scripts/validate-references.js` | exit 0 — passed, 2,142 entries; 2 warnings outside this slice (`general-llm/c-eval.md` alternatives, a `related_tips` 3-cycle) |
| `node scripts/validate-internal-links.js` | exit 1 — 4 broken links in two other agents' files, `content/benchmarks/code/swe-polybench.md` and `swe-rebench.md` (missing `./swe-bench-live.md` and `./multi-swe-bench.md`); 0 findings in this slice |
| `node scripts/check-duplicates.js` | exit 0 — duplicate ID check passed, 2,142 content entries |
| Own URL sweep (135 unique URLs) | 135 HTTP 200, 0 non-200 |

Notes for the coordinator: the internal-link failure is outside this slice and must
be fixed by the code-benchmark owner before the combined tree is green. The shared
tree also had no remaining taxonomy errors at the final run time.
