# slice-24-mixed-1 — 2026-12-27

25 entries checked, 25 refreshed, 0 sources unreachable, 5 notable corrections (14 architectures, 7 build examples, 4 community entries).

## Per-entry changes

| Path | Change |
|---|---|
| content/architectures/data-strategy/choose-vector-db.md | Dates + footer only |
| content/architectures/evaluation-strategy/choose-eval-framework.md | Dates + footer only |
| content/architectures/evaluation-strategy/choose-observability-tool.md | Dates + footer only |
| content/architectures/model-selection/choose-agent-framework.md | Dates + footer; noted AutoGen repo is archived |
| content/architectures/model-selection/choose-llm.md | Dates + footer only |
| content/architectures/reference-stacks/enterprise-scale.md | Dates + footer only |
| content/architectures/reference-stacks/lean-mvp.md | Dates + footer only |
| content/architectures/reference-stacks/local-first.md | Dates + footer only |
| content/architectures/reference-stacks/multi-agent-system.md | Dates + footer only |
| content/architectures/reference-stacks/production-rag.md | Dates + footer only |
| content/architectures/reference-stacks/research-platform.md | Dates + footer only |
| content/architectures/serving-patterns/choose-deployment-target.md | Dates + footer only |
| content/architectures/system-design/choose-memory-solution.md | Dates + footer only |
| content/architectures/system-design/rag-vs-fine-tuning.md | Dates + footer only |
| content/build-examples/agent-systems/advanced-multi-agent-research.md | Refreshed note + footer; links and related entries checked |
| content/build-examples/agent-systems/starter-simple-react-agent.md | Refreshed note + footer; links and related entries checked |
| content/build-examples/evaluation-pipelines/intermediate-regression-eval-harness.md | Refreshed note + honest footer (source check 2026-12-27; execution recorded 2026-09-03) |
| content/build-examples/fine-tuning-workflows/intermediate-sft-dataset-prep.md | Refreshed note; links checked |
| content/build-examples/multimodal/intermediate-image-preprocessing-pipeline.md | Refreshed note; links checked |
| content/build-examples/rag-systems/advanced-self-correcting-rag.md | Refreshed note; links checked |
| content/build-examples/rag-systems/starter-basic-rag-chatbot.md | Refreshed note; links checked |
| content/community/chat/eleutherai-discord.md | last_checked + evidence refreshed; site invite link, 2026-12-14 publication date and SOAR 2026 verified |
| content/community/chat/hugging-face-discord.md | last_checked + evidence refreshed; invite redirect and same-day forum activity (2026-12-27) verified |
| content/community/chat/langchain-slack.md | last_checked + evidence refreshed; community page still promotes Slack and the Forum |
| content/community/creators/assemblyai-youtube.md | last_checked + evidence refreshed; direct YouTube upload dates now available; stale draft wording removed |

All 14 architectures have `last_reviewed: 2026-12-27` and `tradeoffs_as_of: 2026-12-27`. All 4 community entries have `last_checked: 2026-12-27`.

## Notable corrections

1. **AutoGen is archived** — `choose-agent-framework.md` now states the `microsoft/autogen` repository is archived (confirmed on GitHub), reinforcing the existing "use Microsoft Agent Framework for new work" guidance.
2. **AssemblyAI YouTube now has direct activity evidence** — the videos page shows uploads 3 days, 13 days and 2 weeks ago (checked 2026-12-27), and the blog posts dated items through 2026-11-20. The old "no dated upload evidence" caveat and the stale `enrichment_status: draft` sentence in the body were removed.
3. **Hugging Face Discord** — `huggingface.co/join/discord` redirects to `discord.com/invite/JfAtkvEtRb`; the Hugging Face forum latest feed showed same-day posts on 2026-12-27.
4. **EleutherAI Discord** — site links `discord.gg/eleutherai` and lists research publications dated through 2026-12-14; activity evidence updated.
5. **LangChain Slack** — the community page still promotes Slack as the real-time channel alongside `forum.langchain.com`; evidence date updated.

## Verification notes

- All 25 files parse as YAML, match their JSON schemas (Ajv), carry `last_reviewed: 2026-12-27`, and have updated body footers where a footer exists.
- All relative Markdown links resolve, and all frontmatter ID references (projects, tools, build examples, tips, decisions, prerequisites, extends) exist in `data/index.json`.
- External URLs in the slice were requested with curl (11 unique): all reachable except `reddit.com/r/LangChain/...` which returns 403 to automated clients. That link was left unchanged; the current `langchain.com/community` page independently confirms Slack and the Forum as the active channels.
- Build examples were source-checked only; no sandbox re-runs were done, and the notes state the original execution date and limitations.
