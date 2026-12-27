# Slice 26 — mixed-3 (papers + tips) — 2026-12-27

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 7 notable corrections.

## Per-entry record

### Papers (20)

- `content/research/agents-and-reasoning/yao-2022-react.md` — arXiv record (2210.03629), title, authors, code repo, OpenReview venue and resource links verified; date and notes only.
- `content/research/agents-and-reasoning/yao-2023-tree-of-thoughts.md` — arXiv (2305.10601) and links verified; replaced broken Papers With Code link (redirected to HF trending) with Hugging Face Papers URL; date and notes.
- `content/research/evaluation-and-safety/es-2023-ragas.md` — arXiv (2309.15217), authors, RAGAS repo and docs link verified (docs redirect to `/en/stable/`); date and notes only.
- `content/research/evaluation-and-safety/zheng-2023-llm-as-a-judge.md` — arXiv (2306.05685), authors, FastChat repo, NeurIPS page verified; fixed broken Papers With Code link, updated LMArena link to arena.ai, fixed stale internal reference id; date and notes.
- `content/research/foundational/brown-2020-gpt3.md` — arXiv (2005.14165), authors, NeurIPS page verified; Chinchilla ACM link verified live via reader; date and notes only.
- `content/research/foundational/devlin-2018-bert.md` — arXiv (1810.04805), authors, BERT repo, ACL Anthology page verified; date and notes only.
- `content/research/foundational/dubey-2024-llama3.md` — arXiv (2407.21783), title, repo and links verified; author order follows arXiv v1 (Dubey first), noted; date and notes only.
- `content/research/foundational/lewis-2020-rag.md` — arXiv (2005.11401), authors, NeurIPS PDF verified; fixed broken Papers With Code link and stale internal reference id; date and notes.
- `content/research/foundational/vaswani-2017-attention.md` — arXiv (1706.03762), authors, tensor2tensor repo, NeurIPS page verified; date and notes only.
- `content/research/inference-and-efficiency/frantar-2022-gptq.md` — arXiv (2210.17323), authors, GPTQ repo, OpenReview page and GPTQModel link verified; date and notes only.
- `content/research/inference-and-efficiency/leviathan-2022-speculative-decoding.md` — arXiv (2211.17192), authors, ICML page verified; replaced dead `sifal.social` analysis link (DNS failure) with a live 2024 ACL Findings survey; date and notes.
- `content/research/retrieval-and-memory/edge-2024-graphrag.md` — arXiv (2404.16130), authors, microsoft/graphrag repo verified; updated tianpan.co link to its canonical non-redirecting URL; date and notes.
- `content/research/retrieval-and-memory/gao-2022-hyde.md` — arXiv (2212.10496), authors, HyDE repo, ACL Anthology page verified; date and notes only.
- `content/research/retrieval-and-memory/sarthi-2024-raptor.md` — arXiv (2401.18059), authors, RAPTOR repo, OpenReview page verified; date and notes only.
- `content/research/training-and-alignment/bai-2022-constitutional-ai.md` — arXiv (2212.08073), authors and analysis link verified; no official code repo exists, `has_code: false` kept; date and notes only.
- `content/research/training-and-alignment/deepseek-ai-2025-r1.md` — arXiv (2501.12948), title, DeepSeek-R1 repo and open-r1 link verified; date and notes only.
- `content/research/training-and-alignment/dettmers-2023-qlora.md` — arXiv (2305.14314), authors, QLoRA repo, NeurIPS page and bitsandbytes link verified; date and notes only.
- `content/research/training-and-alignment/hu-2021-lora.md` — arXiv (2106.09685), authors, LoRA repo, OpenReview page and PEFT docs verified; date and notes only.
- `content/research/training-and-alignment/ouyang-2022-instructgpt.md` — arXiv (2203.02155), authors, OpenAI repo, NeurIPS page verified; RLHF explainer (decodethefuture.org) verified live via reader, updated October 2026; date and notes only.
- `content/research/training-and-alignment/rafailov-2023-dpo.md` — arXiv (2305.18290), authors, DPO repo and analysis link verified; replaced generic NeurIPS 2023 listing URL with the specific DPO proceedings page; date and notes.

### Tips (5)

- `content/tips-and-tricks/agents-and-orchestration/add-a-max-step-budget-to-every-agent.md` — re-read, guidance accurate; fixed internal reference `simple-react-agent` → `starter-simple-react-agent` (that build example applies the same step-budget pattern); date and notes.
- `content/tips-and-tricks/agents-and-orchestration/cap-agent-tool-retries.md` — re-read; related tips resolve; date and notes only.
- `content/tips-and-tricks/agents-and-orchestration/keep-a-kill-switch-for-agent-actions.md` — re-read; related tips resolve; date and notes only.
- `content/tips-and-tricks/agents-and-orchestration/make-success-criteria-machine-checkable.md` — re-read; related tips and research reference resolve; date and notes only.
- `content/tips-and-tricks/agents-and-orchestration/require-human-approval-for-irreversible-actions.md` — re-read; LangGraph interrupt example still matches the pattern; date and notes only.

## Notable corrections

1. Replaced three broken Papers With Code links that redirected to `huggingface.co/papers/trending` (Tree of Thoughts, LLM-as-a-Judge, RAG) with the matching Hugging Face Papers pages.
2. Updated Chatbot Arena link from `lmarena.ai` (redirects) to `arena.ai`, and described Arena as formerly LMArena.
3. Fixed stale internal id references: `ragas-paper` → `es-2023-ragas` (LLM-as-a-Judge and RAG entries), and `simple-react-agent` → `starter-simple-react-agent`.
4. Replaced the dead `sifal.social` speculative-decoding analysis link with the 2024 ACL Findings survey (`aclanthology.org/2024.findings-acl.456.pdf`, verified 200).
5. Updated the GraphRAG `tianpan.co` link to its canonical path (old path 200-redirects).
6. Replaced the generic NeurIPS 2023 listing for DPO with the exact proceedings page for the paper.
7. Added dated `enrichment_notes` (all 25 under the 400-character limit) and set `last_reviewed: 2026-12-27`; `enrichment_status` unchanged (including 3 `verified` papers).

## Sources unreachable

None left unresolved. Bot-blocked on plain curl but verified with the reader tool: `dl.acm.org` (Chinchilla, 403), `decodethefuture.org` (403), `arena.ai` (403). `en.wikipedia.org/wiki/Attention_Is_All_You_Need` returned HTTP 429 to curl (rate limit, not a dead link); left unchanged. OpenReview forum links answer with a browser-challenge redirect to curl; these are the canonical venue URLs and were left unchanged.

## Coordinator notes

- Not in my slice: `content/research/retrieval-and-memory/_index.md` line 15 also says `ragas-paper`; it should be `es-2023-ragas` (or left for the owning slice/coordinator).
- In the other 17 papers, Papers With Code links return HTTP 200 and redirect to the matching `huggingface.co/papers/<arxiv_id>` page, so they were kept and their labels were not renamed.
- `dubey-2024-llama3` frontmatter author order (Dubey first) matches arXiv v1; current arXiv metadata lists Grattafiori first. Id/title left unchanged.
- All 25 files parse via `scripts/utils/frontmatter.js` `readMarkdown` and validate against the `research`/`tip` JSON schemas.
