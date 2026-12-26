# Draft promotion batch — 2026-12-25

Promoted the 54 benchmark entries identified as ready in the 2026-12-25 draft review. The other 241 entries from the 2026-12-25 batch remain `draft`.

## Criteria applied

All 54 passed the promotion bar in `scripts/promote-drafts.js`:

1. `last_reviewed` is within 180 days and `enrichment_notes` is non-empty.
2. Notes record a completed check (`Verified against …`).
3. Notes record no unresolved-gap markers.
4. Notes cite external sources (paper, arXiv, dataset, leaderboard, anthology, or repository documentation).
5. Taxonomy coupling rules hold: none has `protocol_confidence: ambiguous`.
6. None has a `github_url`, so no live GitHub metadata check applies.

The promotion was applied selectively to these 54 files; the catalogue-wide script was not run against other drafts.

## Result

| Bucket | Count |
|---|---:|
| Promoted draft → reviewed | 54 |
| Audit line appended to `enrichment_notes` | 16 |
| Audit recorded in this report only (notes would exceed 400-char schema cap) | 38 |
| Other 2026-12-25 entries kept as draft | 241 |

## Promoted benchmarks (54)

- `agencybench` — `content/benchmarks/agents/agencybench.md` — audit: notes
- `appworld` — `content/benchmarks/agents/appworld.md` — audit: report-only
- `assistantbench` — `content/benchmarks/agents/assistantbench.md` — audit: notes
- `gaia2` — `content/benchmarks/agents/gaia2.md` — audit: notes
- `harbor-index` — `content/benchmarks/agents/harbor-index.md` — audit: notes
- `skillsbench` — `content/benchmarks/agents/skillsbench.md` — audit: report-only
- `theagentcompany` — `content/benchmarks/agents/theagentcompany.md` — audit: report-only
- `workarena` — `content/benchmarks/agents/workarena.md` — audit: notes
- `ds-1000` — `content/benchmarks/code/ds-1000.md` — audit: report-only
- `scicode` — `content/benchmarks/code/scicode.md` — audit: notes
- `spider-2` — `content/benchmarks/code/spider-2.md` — audit: notes
- `swe-bench-multilingual` — `content/benchmarks/code/swe-bench-multilingual.md` — audit: report-only
- `swe-bench-multimodal` — `content/benchmarks/code/swe-bench-multimodal.md` — audit: notes
- `swe-bench-pro` — `content/benchmarks/code/swe-bench-pro.md` — audit: report-only
- `swe-lancer` — `content/benchmarks/code/swe-lancer.md` — audit: report-only
- `hal` — `content/benchmarks/evaluation-methods/hal.md` — audit: report-only
- `ifbench` — `content/benchmarks/evaluation-methods/ifbench.md` — audit: report-only
- `livebench-2` — `content/benchmarks/evaluation-methods/livebench-2.md` — audit: report-only
- `mixeval` — `content/benchmarks/evaluation-methods/mixeval.md` — audit: report-only
- `rm-bench` — `content/benchmarks/evaluation-methods/rm-bench.md` — audit: report-only
- `arc-agi-2` — `content/benchmarks/general-llm/arc-agi-2.md` — audit: notes
- `gdpval` — `content/benchmarks/general-llm/gdpval.md` — audit: report-only
- `healthbench` — `content/benchmarks/general-llm/healthbench.md` — audit: report-only
- `legalbench` — `content/benchmarks/general-llm/legalbench.md` — audit: notes
- `matharena` — `content/benchmarks/general-llm/matharena.md` — audit: report-only
- `mmlu-redux` — `content/benchmarks/general-llm/mmlu-redux.md` — audit: report-only
- `supergpqa` — `content/benchmarks/general-llm/supergpqa.md` — audit: notes
- `blink` — `content/benchmarks/multimodal/blink.md` — audit: report-only
- `hallusionbench` — `content/benchmarks/multimodal/hallusionbench.md` — audit: notes
- `liveav-bench` — `content/benchmarks/multimodal/liveav-bench.md` — audit: report-only
- `longvideobench` — `content/benchmarks/multimodal/longvideobench.md` — audit: report-only
- `mmmu-pro` — `content/benchmarks/multimodal/mmmu-pro.md` — audit: report-only
- `mvbench` — `content/benchmarks/multimodal/mvbench.md` — audit: report-only
- `pope` — `content/benchmarks/multimodal/pope.md` — audit: notes
- `screenspot-pro` — `content/benchmarks/multimodal/screenspot-pro.md` — audit: report-only
- `video-mmmu` — `content/benchmarks/multimodal/video-mmmu.md` — audit: report-only
- `vsi-bench` — `content/benchmarks/multimodal/vsi-bench.md` — audit: report-only
- `bright` — `content/benchmarks/retrieval-rag/bright.md` — audit: report-only
- `crag` — `content/benchmarks/retrieval-rag/crag.md` — audit: report-only
- `financebench` — `content/benchmarks/retrieval-rag/financebench.md` — audit: report-only
- `helmet` — `content/benchmarks/retrieval-rag/helmet.md` — audit: report-only
- `longbench-v2` — `content/benchmarks/retrieval-rag/longbench-v2.md` — audit: report-only
- `multihop-rag` — `content/benchmarks/retrieval-rag/multihop-rag.md` — audit: report-only
- `ragtruth` — `content/benchmarks/retrieval-rag/ragtruth.md` — audit: report-only
- `sealqa` — `content/benchmarks/retrieval-rag/sealqa.md` — audit: notes
- `agent-safetybench` — `content/benchmarks/safety/agent-safetybench.md` — audit: report-only
- `bountybench` — `content/benchmarks/safety/bountybench.md` — audit: report-only
- `cve-bench` — `content/benchmarks/safety/cve-bench.md` — audit: notes
- `cybench` — `content/benchmarks/safety/cybench.md` — audit: report-only
- `cyberseceval` — `content/benchmarks/safety/cyberseceval.md` — audit: report-only
- `injecagent` — `content/benchmarks/safety/injecagent.md` — audit: report-only
- `r-judge` — `content/benchmarks/safety/r-judge.md` — audit: report-only
- `toolemu` — `content/benchmarks/safety/toolemu.md` — audit: notes
- `xstest` — `content/benchmarks/safety/xstest.md` — audit: report-only

## Kept as draft

The 60 projects, 53 tools, 56 research papers, 66 tips, and 6 held benchmarks remain `draft`. See the draft review report for reasons and remaining fixes.
