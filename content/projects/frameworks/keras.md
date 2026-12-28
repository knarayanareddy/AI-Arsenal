---
id: keras
name: Keras
version_tracked: null
artifact_type: framework
category: llms
subcategory: frameworks
description: "Multi-backend deep learning API that runs the same Keras 3 models on JAX, TensorFlow, PyTorch or OpenVINO"
github_url: "https://github.com/keras-team/keras"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Keras team"
tags: [jax, pytorch, transformers, training, inference, vision]
maturity: production
cost_model: open-source
github_stars: 64510
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-23"
docs_url: "https://keras.io"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose, language, vision, audio]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "High-level deep learning API and model-definition layer that runs on JAX, TensorFlow, PyTorch or OpenVINO backends"
best_for:
  - "You want a high-level model-building API that can switch between JAX, TensorFlow and PyTorch backends without rewriting layers and training code."
  - "Your team needs to share Keras layers or models with native PyTorch or JAX training loops and preserve the option to move backends later."
avoid_if:
  - "Your project depends on backend-specific APIs such as custom CUDA extensions or JAX transforms throughout the codebase; Keras's portability layer limits direct access."
  - "You need the smallest possible Python dependency footprint; Keras requires a full backend package such as TensorFlow, JAX or PyTorch."
upstream_dependencies: []
downstream_consumers: []
alternatives: [jax-ml-jax, tensorflow-tensorflow, google-flax]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (64,508 stars, pushed 2026-12-23, Apache-2.0, Python). Independent: Neurohive's October 2026 run (https://neurohive.io/en/guides/tensorflow-vs-pytorch) tested the same Keras 3.15.1 model on TensorFlow, JAX and PyTorch and got 96.4%, 96.9% and 96.9% accuracy. No model run by Arsenal."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Keras is a high-level deep learning API now centred on Keras 3. A Keras model, layer or metric can run on a chosen backend: TensorFlow, JAX or PyTorch for training and inference, with OpenVINO available for inference only. The project provides the familiar layer and model-building interface along with training loops, while the selected backend supplies execution, GPU support and the lower-level graph. Keras 2 remains available separately as `tf-keras`.

## Why it's in the Arsenal

Keras is one of the few APIs that has survived multiple deep learning generations and now sits above three major runtimes. That makes it a useful reference for portability: the same model code can move from JAX to PyTorch or TensorFlow when performance, deployment or team skills change. It also appears in codebases that mix high-level Keras definitions with low-level backend loops, which is a pattern worth documenting next to JAX, TensorFlow and PyTorch entries.

## Architecture

A model is assembled from layers and compiled or directly executed through the Keras API. The backend is chosen before importing Keras by setting `KERAS_BACKEND` to `tensorflow`, `jax`, `torch` or `openvino`, or by editing `~/.keras/keras.json`; README notes the backend cannot be switched after import. Keras components are designed to cross framework boundaries: a layer or metric written for Keras can be used inside a native TensorFlow, JAX or PyTorch workflow, and a Keras training loop can run on any installed backend. Backend minimum versions are listed in the README, and GPU setup uses backend-specific CUDA requirement files or package installs. OpenVINO is explicitly inference-only, intended for `model.predict()` rather than training.

## Ecosystem Position

Keras overlaps with JAX, TensorFlow and Flax at the model-building layer, but it sits above them rather than owning a distinct runtime. TensorFlow has its own high-level API and production serving stack; JAX offers functional transforms and compiler control that Keras hides; Flax provides a JAX-native module system. Keras competes with those APIs for teams that want high-level, portable model definitions, and it complements them by letting Keras components drop into native loops. It is not a serving framework or a distributed-training control plane, so deployment and orchestration are chosen separately.

## Getting Started

```bash
pip install keras --upgrade
pip install jax            # choose tensorflow, jax or torch as the backend
export KERAS_BACKEND="jax"
python -c "import keras; print(keras.__version__)"
```

Install the backend of choice before importing Keras, and use a clean environment per backend to avoid CUDA version mismatch. For OpenVINO, install that backend and use it only for prediction.

## Key Use Cases

1. **Backend migration**: develop a model once and test it on JAX and PyTorch to compare speed or deployment options before committing.
2. **Shared model definitions**: keep layers, losses and metrics in Keras so research notebooks and production training code use the same components.
3. **Native-loop integration**: take a Keras model into a PyTorch `Module` or a JAX training step instead of rewriting the architecture.
4. **Broad model coverage**: build computer vision, text, audio, time-series and recommendation models through one documented API.

## Strengths

- Backend portability protects model code from a single framework's performance or ecosystem shifts.
- Keras components interoperate with native TensorFlow, JAX and PyTorch loops rather than requiring a closed runtime.
- The API is stable, extensively documented and widely taught, which lowers onboarding cost.
- Keras 3 supports both training and inference across three mature backends plus OpenVINO inference.

## Limitations

- The portability layer cannot expose every custom kernel, compiler pass or backend transform; low-level performance work eventually reaches the backend directly.
- Backend versions move independently, and README maintains a minimum-version table because a Keras upgrade can require a backend upgrade first.
- The backend is fixed at import time, which complicates notebooks or services that want different backends in one process.
- The README's performance range comparing backends comes from the project's own benchmark page; this review did not reproduce those numbers or train a model.

## Relation to the Arsenal

Keras is a framework-phase entry alongside JAX, TensorFlow and Flax. Choose Keras when high-level model definitions and backend portability matter; choose JAX for functional transforms and compiler control, TensorFlow for its ecosystem and production tooling, and Flax for a JAX-native module style. It pairs with Burn and Tinygrad as an alternative answer to the question of how much framework machinery a model actually needs.

## Resources

- [GitHub repository](https://github.com/keras-team/keras)
- [Keras documentation](https://keras.io)
- [Keras 3 release announcement](https://keras.io/keras_3/)
