# Draft promotion batch — projects and tools (2026-12-26)

Checked the 113 draft project and tool entries added on 2026-12-25 against the
promotion gate in `scripts/promote-drafts.js`, plus live GitHub metadata for
the 41 entries with a GitHub URL that passed the offline gate (all 41 passed, checked 2026-12-26).

## Result

| Bucket | Count |
|---|---|
| Promoted draft→reviewed | 69 (29 projects, 40 tools) |
| Held as draft | 44 (31 projects, 13 tools) |

## Criteria

1. Fresh review record (`last_reviewed` ≤ 180 days, non-empty `enrichment_notes`)
2. Notes record a completed check and no unresolved gaps
3. Third-party signal (`buzz_sources` or external URL in notes)
4. Vertical coupling rules pass
5. Live GitHub check passes for entries with `github_url` (repo exists, archive state matches `status`, recorded license matches live SPDX, active/pushed claims consistent within 180 days)

## Promoted entries

| Entry | Type | Live GitHub check | Audit line in note |
|---|---|---|---|
| `agensh` | project | stars=2152 pushed=2026-12-22 archived=false | yes |
| `agent-browser` | project | stars=56870 pushed=2026-12-26 archived=false | yes |
| `artex` | project | stars=53375 pushed=2026-12-26 archived=false | yes |
| `noca` | project | stars=13236 pushed=2026-12-23 archived=false | yes |
| `open-design` | project | stars=113604 pushed=2026-12-26 archived=false | yes |
| `openmaic` | project | stars=49287 pushed=2026-12-26 archived=false | yes |
| `rea` | project | stars=511354 pushed=2026-12-26 archived=false | yes |
| `t3-code` | project | stars=112933 pushed=2026-12-26 archived=false | yes |
| `future-agi` | project | stars=6207 pushed=2026-12-26 archived=false | yes |
| `basic-memory` | project | stars=5099 pushed=2026-12-25 archived=false | yes |
| `claude-mem` | project | stars=124207 pushed=2026-12-26 archived=false | yes |
| `code-graph-rag` | project | stars=5491 pushed=2026-12-26 archived=false | yes |
| `mcp-memory-service` | project | stars=2239 pushed=2026-12-26 archived=false | yes |
| `mem-os` | project | stars=12708 pushed=2026-12-26 archived=false | yes |
| `openkb` | project | stars=5098 pushed=2026-07-22 archived=false | yes |
| `openviking` | project | stars=44115 pushed=2026-12-26 archived=false | yes |
| `weknora` | project | stars=40061 pushed=2026-12-26 archived=false | yes |
| `xerj` | project | stars=28007 pushed=2026-12-26 archived=false | yes |
| `haru` | project | stars=1499 pushed=2026-12-08 archived=false | yes |
| `mirage` | project | stars=26 pushed=2026-12-08 archived=false | yes |
| `mistral-multimodal-embed` | project | stars=58 pushed=2026-12-01 archived=false | yes |
| `sensenova-vision` | project | stars=748 pushed=2026-12-21 archived=false | yes |
| `harness2` | project | stars=33457 pushed=2026-11-02 archived=false | yes |
| `playwright-mcp` | project | stars=41486 pushed=2026-12-26 archived=false | yes |
| `llm-compressor` | project | stars=4057 pushed=2026-12-25 archived=false | yes |
| `model-optimizer` | project | stars=5873 pushed=2026-12-26 archived=false | yes |
| `omlx` | project | stars=26341 pushed=2026-12-26 archived=false | yes |
| `otari` | project | stars=1149 pushed=2026-12-26 archived=false | yes |
| `loongforge` | project | stars=1158 pushed=2026-12-25 archived=false | yes |
| `apify` | tool | — | yes |
| `brave-search-api` | tool | — | report-only (400-char cap) |
| `cloudflare-ai-search` | tool | — | report-only (400-char cap) |
| `extend-ai` | tool | — | yes |
| `linkup` | tool | — | yes |
| `mcp-console` | tool | stars=91 pushed=2026-12-23 archived=false | report-only (400-char cap) |
| `nimbleway` | tool | — | yes |
| `octen` | tool | — | report-only (400-char cap) |
| `serper` | tool | — | yes |
| `amp` | tool | — | yes |
| `crush` | tool | stars=29873 pushed=2026-12-26 archived=false | yes |
| `factory` | tool | — | yes |
| `kiro` | tool | — | yes |
| `qoder` | tool | — | yes |
| `qwen-code` | tool | stars=31597 pushed=2026-12-26 archived=false | report-only (400-char cap) |
| `trae` | tool | — | report-only (400-char cap) |
| `warp` | tool | — | yes |
| `zed` | tool | stars=97654 pushed=2026-12-26 archived=false | yes |
| `confident-ai` | tool | — | report-only (400-char cap) |
| `datadog-llm-observability` | tool | — | report-only (400-char cap) |
| `enkrypt-ai` | tool | — | report-only (400-char cap) |
| `lakera-guard` | tool | — | report-only (400-char cap) |
| `openguardrails` | tool | — | report-only (400-char cap) |
| `promptarmor` | tool | — | report-only (400-char cap) |
| `deepinfra` | tool | — | report-only (400-char cap) |
| `prime-intellect` | tool | — | report-only (400-char cap) |
| `tinker` | tool | — | report-only (400-char cap) |
| `hatchet` | tool | stars=8508 pushed=2026-12-24 archived=false | report-only (400-char cap) |
| `inngest` | tool | stars=6153 pushed=2026-12-26 archived=false | yes |
| `scalekit` | tool | — | report-only (400-char cap) |
| `trigger-dev` | tool | stars=17017 pushed=2026-12-23 archived=false | report-only (400-char cap) |
| `windmill` | tool | stars=19267 pushed=2026-12-26 archived=false | report-only (400-char cap) |
| `zapier-mcp` | tool | — | yes |
| `agentgateway` | tool | stars=7057 pushed=2026-12-26 archived=false | report-only (400-char cap) |
| `bedrock-agentcore-gateway` | tool | — | report-only (400-char cap) |
| `cloudflare-ai-gateway` | tool | — | report-only (400-char cap) |
| `docker-mcp-gateway` | tool | stars=1673 pushed=2026-11-19 archived=true | report-only (400-char cap) |
| `obot` | tool | stars=1309 pushed=2026-12-23 archived=false | yes |
| `truefoundry-mcp-gateway` | tool | — | report-only (400-char cap) |
| `vercel-ai-gateway` | tool | — | report-only (400-char cap) |

## Held entries

| Entry | Type | Reason |
|---|---|---|
| `agent-desktop` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `agent-s` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `claw-orchestrator` | project | Still draft: no completed third-party review recorded. |
| `decepticon` | project | Still draft: no completed third-party review recorded. |
| `feynman` | project | Still draft: no completed third-party review recorded. |
| `freefall` | project | Still draft: no completed third-party review recorded. |
| `future-agi-omega` | project | Still draft: no completed third-party review recorded. |
| `mobilerun` | project | Still draft: no completed third-party review recorded. |
| `orchestrator-ao` | project | Still draft: no completed third-party review recorded. |
| `vibe-trading` | project | Still draft: no completed third-party review recorded. |
| `zword` | project | Still draft: no completed third-party review recorded. |
| `agentic-radar` | project | Still draft: no completed third-party review recorded. |
| `coze-loop` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `ifixai` | project | Still draft: no completed third-party review recorded. |
| `orcareplay` | project | Still draft: no completed third-party review recorded. |
| `tracely` | project | Still draft: no completed third-party review recorded. |
| `hindsight` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `langmem` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `supermemory` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `moss-vl` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `sana` | project | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `a2ui` | project | Still draft: no completed third-party review recorded. |
| `context-mode` | project | Still draft: no credible third-party source. |
| `gemini-skills` | project | Still draft: no completed third-party review recorded. |
| `microsoft-mcp-gateway` | project | Still draft: no completed third-party review recorded. |
| `reverse-api-engineer` | project | Still draft: no completed third-party review recorded. |
| `sandbox-runtime` | project | Still draft: no completed third-party review recorded. |
| `sculta` | project | Still draft: no completed third-party review recorded. |
| `basalt` | project | Still draft: no completed third-party review recorded. |
| `inferrax` | project | Still draft: no completed third-party review recorded. |
| `surogate` | project | Still draft: no completed third-party review recorded. |
| `parallel` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `mcp-use` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `arize-ax` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `coval` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `judgeval` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `provael` | tool | Still draft: no independently verifiable third-party source found. |
| `featherless-ai` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `novita-ai` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `sambanova-cloud` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `arcade-ai` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `pipedream-connect` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `bifrost` | tool | Still draft: weak third-party citation removed in the 2026-12-26 audit. |
| `latitude` | tool | Still draft: no independent third-party source remains after the 2026-12-26 citation audit. |
