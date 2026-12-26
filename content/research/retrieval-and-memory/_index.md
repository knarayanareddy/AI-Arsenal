---
title: "Retrieval and Memory Research"
section: "research/retrieval-and-memory"
auto_generated: false
---

# Retrieval and Memory Research

## What belongs here

RAG techniques, dense and hybrid retrieval, long-context memory strategies, knowledge-graph-backed retrieval, vector indexing approaches, and retrieval-specific evaluation techniques (like HyDE's zero-shot retrieval or RAPTOR's hierarchical summarization) — papers whose primary contribution is how a system finds and incorporates external information.

## What does NOT belong here

The paper that coined the term "RAG" itself ([Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](../foundational/lewis-2020-rag.md)) lives in `foundational/`, not here, because nearly every entry in this folder is implicitly building on the vocabulary and framing it established — see that entry's placement rationale for the reasoning. A paper about evaluating RAG pipeline quality (rather than proposing a retrieval technique itself) belongs in `evaluation-and-safety/` (see `ragas-paper` there).

## Engineering frame

When I am designing a retrieval or memory system for an LLM application, which technique fits my specific retrieval problem (global summarization vs. targeted lookup vs. zero-shot retrieval without labeled data), and is it still the current default or has simpler tooling superseded it in practice?

## Reading order guidance

- Read [Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)](./gao-2022-hyde.md) first for the narrowest, most broadly-applicable technique (useful specifically when you lack labeled relevance data).
- Read [RAPTOR](./sarthi-2024-raptor.md) next for hierarchical, multi-level summarization retrieval — a different retrieval shape than flat top-k search.
- Read [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](./edge-2024-graphrag.md) last — the narrowest-scope entry in this folder, useful specifically for global/holistic summarization queries over private corpora, not general-purpose RAG.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Retrieval And Memory in This Phase

### Recently Added

- [RepeatMem: Scope-Aware Retrieval for Scope-Complete Queries in Long-Horizon Agent Memory](./an-2026-repeatmem.md)
- [Parameters vs. Context: Fine-Grained Control of Knowledge Reliance in Language Models](./bi-2026-parameters-vs-context.md)
- [A-RAG: Scaling Agentic Retrieval-Augmented Generation via Hierarchical Retrieval Interfaces](./du-2026-a-rag.md)
- [MiniRAG: Towards Extremely Simple Retrieval-Augmented Generation](./fan-2026-minirag.md)
- [LightMem: Lightweight and Efficient Memory-Augmented Generation](./fang-2026-lightmem.md)
- [RAG vs. GraphRAG: A Systematic Evaluation and Key Insights](./han-2026-rag-vs-graphrag.md)
- [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions](./hu-2026-memoryagentbench.md)
- [MAGMA: A Multi-Graph based Agentic Memory Architecture for AI Agents](./jiang-2026-magma.md)
- [ViDoRe V3: A Comprehensive Evaluation of Retrieval Augmented Generation in Complex Real-World Scenarios](./loison-2026-vidore-v3.md)
- [Averaging, Not Adding: A Second Relevant Passage Can Lower an LLM Reader's Odds](./lyu-2026-averaging-not-adding.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [RepeatMem: Scope-Aware Retrieval for Scope-Complete Queries in Long-Horizon Agent Memory](./an-2026-repeatmem.md) — RepeatMem precomputes query-independent key-to-session access paths for agent memory, then compiles each query into a Boolean selection program to improve scope-complete retrieval without full-scan cost.
- [Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection](./asai-2023-self-rag.md) — Trains an LM to emit reflection tokens deciding when to retrieve and whether retrieved passages support its output — making retrieval adaptive and self-critiqued instead of always-on, and improving factuality over standard RAG
- [Managing Procedural Memory in LLM Agents: Control, Adaptation, and Evaluation](./belikova-2026-after.md) — Introduces AFTER, a 382-task benchmark for testing whether procedural skills learned by agents transfer across tasks, roles, and model backbones.
- [Parameters vs. Context: Fine-Grained Control of Knowledge Reliance in Language Models](./bi-2026-parameters-vs-context.md) — CK-PLUG uses entropy shifts after context insertion to detect knowledge conflicts and one tuning parameter to control whether a model relies on parametric memory or retrieved context.
- [Improving Language Models by Retrieving from Trillions of Tokens](./borgeaud-2021-retro.md) — RETRO augments a Transformer with chunk-level retrieval from a trillions-of-tokens database via cross-attention, letting a small model match much larger ones -- retrieval as a way to move knowledge out of parameters and into an index
- [A-RAG: Scaling Agentic Retrieval-Augmented Generation via Hierarchical Retrieval Interfaces](./du-2026-a-rag.md) — A-RAG exposes hierarchical keyword search, semantic search and chunk-read tools directly to the model, so the agent decides how to search across granularities instead of following a fixed RAG pipeline.
- [From Local to Global: A Graph RAG Approach to Query-Focused Summarization](./edge-2024-graphrag.md) — Built a knowledge-graph index with hierarchical community summaries for global, holistic corpus queries -- reach for GraphRAG only for 'summarize the whole dataset' queries, given its indexing cost runs 100x-6000x that of standard vector RAG
- [MiniRAG: Towards Extremely Simple Retrieval-Augmented Generation](./fan-2026-minirag.md) — MiniRAG pairs a heterogeneous graph of text chunks and named entities with lightweight topology-enhanced retrieval so small language models can approach LLM-based RAG while using about 25% of the storage.
- [LightMem: Lightweight and Efficient Memory-Augmented Generation](./fang-2026-lightmem.md) — LightMem splits agent memory into sensory filtering, topic-aware short-term consolidation and offline sleep-time long-term updates, reporting up to 7.7%/29.3% accuracy gains and large token and API-call cuts on LongMemEval and LoCoMo.
- [Precise Zero-Shot Dense Retrieval without Relevance Labels](./gao-2022-hyde.md) — Showed you can retrieve well in a zero-shot setting by generating a hypothetical answer first and embedding that instead of the raw query, meaning you should reach for HyDE specifically when you have no labeled relevance data to train or fine-tune a retriever
- [REALM: Retrieval-Augmented Language Model Pre-Training](./guu-2020-realm.md) — First model to pretrain a language model jointly with a learned neural retriever over Wikipedia, backpropagating through retrieval — establishing that external knowledge can be a trained component of an LM rather than a bolt-on
- [RAG vs. GraphRAG: A Systematic Evaluation and Key Insights](./han-2026-rag-vs-graphrag.md) — A unified evaluation of RAG and text GraphRAG on question answering and query-based summarization finds complementary task-dependent strengths; combining selection and integration strategies improves results.
- [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions](./hu-2026-memoryagentbench.md) — MemoryAgentBench turns long-context datasets into incremental multi-turn tasks covering retrieval, test-time learning, long-range understanding and selective forgetting; evaluated memory agents do not master all four.
- [Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality](./ivanova-2026-hidden-positives.md) — A six-benchmark audit of 11,861 query-code pairs finds 58.9-92.6% of candidates judged relevant are missing from original positive labels; under a unified LLM-judged protocol, a fine-tuned 7B model beats the strongest baseline by 4.6 points.
- [Leveraging Passage Retrieval with Generative Models for Open Domain Question Answering (Fusion-in-Decoder)](./izacard-2020-fid.md) — Fusion-in-Decoder: encode each retrieved passage independently, concatenate the encodings, and let the decoder attend across all of them — scaling QA accuracy monotonically with passage count at linear (not quadratic) encoding cost
- [Unsupervised Dense Information Retrieval with Contrastive Learning (Contriever)](./izacard-2021-contriever.md) — Trained a competitive dense retriever with no labeled query-document pairs, using contrastive learning over automatically-constructed positive pairs — strong zero-shot retrieval and a much better fine-tuning starting point than BM25 or random init.
- [Memory is Reconstructed, Not Retrieved: Graph Memory for LLM Agents](./ji-2026-mragent.md) — Replaces static retrieve-then-reason agent memory with active reconstruction over a Cue-Tag-Content graph -- the agent iteratively explores and prunes retrieval paths as evidence accumulates, gaining up to 23% on LoCoMo/LongMemEval while cutting tokens
- [MAGMA: A Multi-Graph based Agentic Memory Architecture for AI Agents](./jiang-2026-magma.md) — MAGMA stores each agent memory item across separate semantic, temporal, causal and entity graphs and uses policy-guided traversal instead of flat similarity search, reporting gains on LoCoMo and LongMemEval.
- [Billion-scale similarity search with GPUs](./johnson-2017-faiss.md) — The FAISS paper — GPU-accelerated similarity search with product quantization that made billion-vector nearest-neighbor search practical, underpinning large-scale retrieval and vector-store backends
- [Dense Passage Retrieval for Open-Domain Question Answering](./karpukhin-2020-dpr.md) — Showed a simple dual-encoder trained with in-batch negatives beats BM25 for passage retrieval — the paper that made dense embedding retrieval the default, and the direct ancestor of every embedding model powering today's RAG stacks
- [ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT](./khattab-2020-colbert.md) — Introduced late interaction: keep one vector per token and score via MaxSim at query time, capturing term-level matching that single-vector retrieval loses — the architecture behind ColBERTv2/PLAID and modern multi-vector rerankers
- [Evaluating Chunking Strategies for Retrieval-Augmented Generation on Academic Texts](./kreileder-2026-rag-chunking.md) — A negative result: cluster-based semantic chunking did not beat fixed-size or recursive chunking on long academic theses.
- [Dual-Confidence Contrastive Decoding for Retrieval-Augmented Generation](./li-2026-dccd-rag.md) — Uses document- and token-level confidence to suppress conflicting retrieved evidence during training-free RAG decoding.
- [MemT-1.0: Towards Memory-Native Evolution](./li-2026-memt-1-0.md) — Memory foundation model family built on Gated DeltaNet-2 with a stable token-level update and Mixture-of-Storage; at 128K history, MemT-1.0-Nano reports about 1.86x end-to-end inference speedup and 66x less persistent storage than full-context KV cache.
- [Lost in the Middle: How Language Models Use Long Contexts](./liu-2023-lost-in-the-middle.md) — Documented the U-shaped curve: LLMs use information at the beginning and end of long contexts far better than the middle — sometimes scoring worse with relevant context mid-prompt than with no context at all — the finding that shaped RAG context-ordering practice
- [MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution](./liu-2026-memrsi.md) — Recursive policy-harness evolution for personal memory agents: raises average judge score by 8.6 points over the strongest controlled baseline on three multimodal long-term conversational memory benchmarks, with gains across 4B, 9B and 27B managers.
- [ViDoRe V3: A Comprehensive Evaluation of Retrieval Augmented Generation in Complex Real-World Scenarios](./loison-2026-vidore-v3.md) — ViDoRe v3 is a multimodal RAG benchmark of 10 visually rich document collections, about 26,000 pages and 3,099 human-verified queries in six languages; visual retrievers beat textual ones but grounding remains weak.
- [Averaging, Not Adding: A Second Relevant Passage Can Lower an LLM Reader's Odds](./lyu-2026-averaging-not-adding.md) — A 2026 study finds that adding a second, weaker relevant passage can lower an LLM reader’s odds of the right answer because models average evidence rather than sum it; what a passage contributes depends on the rest of the retrieved list.
- [Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs](./malkov-2016-hnsw.md) — Introduced the HNSW graph index for approximate nearest-neighbor search — the algorithm powering most production vector databases and the retrieval step of essentially every RAG system
- [Retrieval as Reasoning: Self-Evolving Agent-Native Retrieval via LLM-Wiki](./ming-2026-llm-wiki.md) — Recasts agent retrieval as search, reading, link traversal, and evidence-sufficiency decisions over a compiled, self-evolving wiki rather than flat embedding lookup.
- [MemGPT: Towards LLMs as Operating Systems](./packer-2023-memgpt.md) — Framed context-window management as an OS problem: the LLM manages its own memory hierarchy via self-editing function calls, paging information between in-context 'main memory' and external storage — the founding pattern of agent memory systems
- [Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks](./reimers-2019-sentence-bert.md) — Sentence-BERT: fine-tune BERT in a siamese architecture so sentences map to independently comparable embeddings — turning O(n²) cross-encoder comparison into O(n) encoding + vector similarity, and spawning the sentence-transformers library that underpins semantic search and RAG
- [VideoRAG: Retrieval-Augmented Generation with Extreme Long-Context Videos](./ren-2026-videorag.md) — VideoRAG combines graph-based textual knowledge grounding with multimodal context encoding to answer questions over extremely long and multi-video corpora, evaluated on a 160-video, 134-hour benchmark.
- [GrepSeek: Training Search Agents for Direct Corpus Interaction](./salemi-2026-grepseek.md) — Trains a compact search agent to find evidence by issuing shell commands (grep-style) directly against the corpus instead of querying a vector index -- validates the index-free retrieval pattern coding agents already use, and shows how to train for it
- [RAPTOR: Recursive Abstractive Processing for Tree-Organized Retrieval](./sarthi-2024-raptor.md) — Showed recursively clustering and summarizing chunks into a multi-level tree lets retrieval pull both fine details and high-level themes -- reach for RAPTOR when queries need cross-document synthesis, not simple fact lookup
- [ContextNest: Verifiable Context Governance for Autonomous AI Agent](./sulpovar-2026-contextnest.md) — A governance spec that adds versioned identities, hash chains and point-in-time reconstruction beneath retrieval.
- [REMORY: Learning Residual Memory for Context Compaction](./xia-2026-remory.md) — Supplements a textual compaction summary with a bounded sequence of learned soft memory tokens conditioned on the summary; on SummHay it approaches the full-context joint score using only 5.2% of input positions.
- [When to use Graphs in RAG: A Comprehensive Analysis for Graph Retrieval-Augmented Generation](./xiang-2026-graphrag-bench.md) — GraphRAG-Bench evaluates graph retrieval-augmented generation across fact retrieval, complex reasoning, contextual summarization and creative generation, and identifies when graph structure actually beats vanilla RAG.
- [MAG: Unifying Retrieval, Reranking, and Search Planning through Shared Parameters](./yang-2026-mag.md) — MAG shares one 4B model across retrieval, reranking and search planning by varying input and depth, improving multi-hop retrieval and enabling a shallow filter that cuts reranking time while keeping recall.
- [Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents](./you-2026-memory-writers.md) — Trains dedicated memory-writer models on Qwen3.5-9B with a unified five-field protocol; an Efficient Writer cut serialized memory tokens by 52.1% versus Quality Writer while offline QA fell 3.13 points.
- [MemPilot: Orchestrating On-Demand Multimodal Memory Curation for LLM Agents](./zhang-2026-mempilot.md) — RL-trains a multi-step memory policy that chooses between query-agnostic retrieval and on-demand curation of raw multimodal history by heterogeneous LLMs/VLMs; on five multimodal agent-memory benchmarks it yields wider performance-cost-latency frontiers.
- [WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales](./zhou-2026-wemm-embedding-omni.md) — Omnimodal embedding family from 0.9B to 35B-A3B covering text, images, documents, audio and video; the 35B-A3B model reaches 65.4 on MMEB-v3 and the family leads audio and audio-visual video benchmarks.
