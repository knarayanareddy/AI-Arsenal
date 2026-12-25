---
title: "Foundational Research"
section: "research/foundational"
auto_generated: false
---

# Foundational Research

## What belongs here

Seminal works that redefined how the field thinks — not merely "important" or "widely cited," but genuinely field-defining, the small set of papers every AI engineer is expected to know by name (Attention Is All You Need, BERT, GPT-3-style scaling demonstrations, foundational technical reports for widely-used model families).

## What does NOT belong here

A paper proposing a specific, reusable technique (a training objective, a quantization method, a retrieval trick) belongs in the phase folder matching that technique's domain (`training-and-alignment/`, `inference-and-efficiency/`, `retrieval-and-memory/`, etc.) even if it is well-known — foundational/ is reserved for papers that changed the field's frame of reference, not papers that are merely popular within an existing frame.

## Engineering frame

What is the small set of papers I need to have actually read — not just heard of — to understand why the rest of this catalog's architecture, training, and inference decisions look the way they do?

## Reading order guidance

- Start with [Attention Is All You Need](./vaswani-2017-attention.md) — the architectural substrate everything else in this catalog builds on.
- Read [BERT](./devlin-2018-bert.md) next to see the encoder-only, bidirectional-pretraining branch of that architecture.
- Read [Language Models are Few-Shot Learners (GPT-3)](./brown-2020-gpt3.md) to see the decoder-only, scale-driven branch that produced the emergent behavior most of today's LLM engineering assumes.
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](./lewis-2020-rag.md) and [The Llama 3 Herd of Models](./dubey-2024-llama3.md) are field-defining for their respective sub-areas (the term "RAG" itself, and the current reference architecture for an open-weight foundation model family) rather than the field as a whole — read them once you have the first three as context.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Foundational in This Phase

### Recently Added

- [Proving and Improving the Platonic Representation Hypothesis with JEPAs](./balestriero-2026-platonic-jepas.md)
- [Understanding and Harnessing Latent Knowledge in Large Foundation Models](./shen-2026-latent-knowledge.md)
- [PaLM: Scaling Language Modeling with Pathways](./chowdhery-2022-palm.md)
- [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](./dosovitskiy-2020-vit.md)
- [Deep Residual Learning for Image Recognition](./he-2015-resnet.md)
- [Training Compute-Optimal Large Language Models](./hoffmann-2022-chinchilla.md)
- [Scaling Laws for Neural Language Models](./kaplan-2020-scaling-laws.md)
- [RoBERTa: A Robustly Optimized BERT Pretraining Approach](./liu-2019-roberta.md)
- [Efficient Estimation of Word Representations in Vector Space (word2vec)](./mikolov-2013-word2vec.md)
- [GPT-4 Technical Report](./openai-2023-gpt4.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Proving and Improving the Platonic Representation Hypothesis with JEPAs](./balestriero-2026-platonic-jepas.md) — Turns the Platonic Representation Hypothesis into a theorem for JEPAs trained on good views of one scene, then shows next-token prediction behaves like a JEPA with bad views and is 42x less sample-efficient for alignment.
- [Language Models are Few-Shot Learners](./brown-2020-gpt3.md) — Showed scaling a decoder-only Transformer to 175B params produces strong few-shot in-context learning with zero gradient updates, meaning you can often solve a new task via prompting instead of fine-tuning
- [PaLM: Scaling Language Modeling with Pathways](./chowdhery-2022-palm.md) — 540B dense transformer trained across two TPU pods — the era's peak few-shot results, the canonical documentation of emergent abilities at scale, and the demonstration that chain-of-thought unlocks reasoning at sufficient size
- [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](./devlin-2018-bert.md) — Showed bidirectional masked-language-model pretraining beats left-to-right pretraining, meaning you should reach for an encoder-only model (not a decoder-only LLM) for classification/embedding tasks
- [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](./dosovitskiy-2020-vit.md) — Splits an image into fixed patches, embeds them like tokens, and feeds them to a plain Transformer encoder -- shows that with enough pretraining data a convolution-free model matches or beats CNNs on image classification
- [The Llama 3 Herd of Models](./dubey-2024-llama3.md) — Documented Meta's dense 405B-parameter Llama 3 herd as an open-weight family competitive with GPT-4 -- the reference technical report for an open-weight family, though Meta's current line has moved to Llama 4's MoE design
- [Deep Residual Learning for Image Recognition](./he-2015-resnet.md) — Introduced residual connections (skip connections) that let networks learn residual functions relative to the identity, making very deep networks trainable and unblocking the depth scaling that later architectures — including Transformers — depend on
- [Training Compute-Optimal Large Language Models](./hoffmann-2022-chinchilla.md) — The Chinchilla paper: showed contemporary LLMs were dramatically undertrained — compute-optimal training scales parameters and data equally (~20 tokens per parameter), and a 70B model trained on 1.4T tokens beat a 280B model — resetting how the field allocates training compute
- [Scaling Laws for Neural Language Models](./kaplan-2020-scaling-laws.md) — Established that language-model loss falls as smooth power laws in parameters, data, and compute across many orders of magnitude — the empirical foundation of the scaling era — though its specific compute-optimal allocation was later corrected by Chinchilla
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](./lewis-2020-rag.md) — Coined 'RAG': a jointly-trained retriever plus generator beats closed-book generation on knowledge-intensive tasks -- ground generation in retrieved documents, though production RAG today uses a simpler decoupled pipeline
- [RoBERTa: A Robustly Optimized BERT Pretraining Approach](./liu-2019-roberta.md) — Shows BERT was significantly undertrained: with more data, longer training, bigger batches, no next-sentence-prediction, and dynamic masking, the same architecture reaches much higher scores -- a lesson that training recipe often matters more than architecture
- [Efficient Estimation of Word Representations in Vector Space (word2vec)](./mikolov-2013-word2vec.md) — Introduced CBOW and skip-gram, shallow models that learn dense word vectors from raw text cheaply enough to scale to billions of words — establishing that meaning can be captured as geometry (king − man + woman ≈ queen) and seeding the entire embedding era.
- [GPT-4 Technical Report](./openai-2023-gpt4.md) — The GPT-4 report: human-professional-level results on real exams (top-10% bar exam), multimodal input, and loss predicted in advance from 1000x-smaller runs — while disclosing no architecture, size, or data details, setting the closed-frontier-report template
- [Language Models are Unsupervised Multitask Learners (GPT-2)](./radford-2019-gpt2.md) — Scaled a decoder-only Transformer LM to 1.5B params on WebText and showed it performs many NLP tasks zero-shot from a natural-language prompt alone — the paper that established prompting and task-agnostic pretraining as the path forward.
- [Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer](./raffel-2019-t5.md) — The T5 paper: cast every NLP task as text-to-text, ran the field's most systematic ablation of transfer-learning choices (objectives, architectures, data, scale), and released C4 — the dataset that seeded a generation of pretraining corpora
- [Understanding and Harnessing Latent Knowledge in Large Foundation Models](./shen-2026-latent-knowledge.md) — Reviews latent knowledge in foundation models: what it is, how probes and interventions test access versus use, and why improved performance does not prove a model learned or used the intended information.
- [Sequence to Sequence Learning with Neural Networks](./sutskever-2014-seq2seq.md) — Framed generation as mapping an input sequence to an output sequence with an encoder-decoder RNN, establishing the seq2seq paradigm that every generative LLM (as prompt-in, text-out) still instantiates
- [LLaMA: Open and Efficient Foundation Language Models](./touvron-2023-llama.md) — Trained 7B–65B models on public data only, overtraining far past Chinchilla-optimal to optimize inference cost rather than training cost — LLaMA-13B beat GPT-3-175B, and the weights' release ignited the open-model ecosystem
- [Llama 2: Open Foundation and Fine-Tuned Chat Models](./touvron-2023-llama2.md) — The release that created the open-weight LLM ecosystem: commercially licensed 7B-70B models plus the most detailed public documentation of the RLHF chat-tuning pipeline at the time — the paper that taught the community how aligned chat models are actually made
- [Attention Is All You Need](./vaswani-2017-attention.md) — Showed self-attention alone (no recurrence or convolution) can model sequences, enabling fully parallelised training that made today's LLM-scale training runs computationally feasible
