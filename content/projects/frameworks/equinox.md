---
id: equinox
name: Equinox
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "JAX library for neural networks and PyTrees with PyTorch-like modules, filtered transforms and runtime checking"
github_url: "https://github.com/patrick-kidger/equinox"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Patrick Kidger and contributors"
tags: [jax, training, inference]
maturity: production
cost_model: open-source
github_stars: 3019
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-10-25"
docs_url: "https://docs.kidger.site/equinox"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "JAX-native module and PyTree library that adds PyTorch-like model classes without introducing a separate framework runtime"
best_for:
  - "You use JAX and want PyTorch-like module classes that remain ordinary PyTrees across jit, grad and vmap."
  - "You need PyTree manipulation utilities, filtered transformation APIs and runtime error checking that core JAX does not provide."
avoid_if:
  - "You already use Flax or Haiku and depend on their ecosystem layers such as optimisers, schedulers or training loops; Equinox focuses on modules and PyTrees while Optax handles optimisation."
  - "Your project needs a high-level trainer or no-code model library; Equinox stays close to JAX transforms rather than owning the training loop."
upstream_dependencies: []
downstream_consumers: []
alternatives: [google-flax, jax-ml-jax, optax]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (3,015 stars, pushed 2026-10-25, Apache-2.0, Python). Independent: Hugging Face blog tutorial (https://huggingface.co/blog/sachithgunasekara/nanojaxgpt) confirms eqx.Module as PyTree, PyTorch-like syntax and filtered transforms. No JAX model run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Equinox is a library for the JAX ecosystem that fills in the parts core JAX does not provide: neural network modules, PyTree utilities, filtered transformation APIs and runtime error checking. Models are defined as classes with PyTorch-like syntax, but those classes are simply registered as JAX PyTrees. The project describes itself as a library rather than a framework because its types work with the rest of JAX without a separate object system.

## Why it's in the Arsenal

JAX gives powerful transforms but leaves module structure and parameter trees to the user. Equinox answers that gap with a small abstraction that does not hide JAX. It is worth cataloguing beside Flax and Optax because it shows a different design point: instead of a framework with trainers and layers, Equinox makes ordinary Python classes and dataclasses the model, then lets `jax.jit`, `jax.grad` and `jax.vmap` operate on them directly.

## Architecture

`eqx.Module` registers a class as a JAX PyTree; fields can be typed as `jax.Array` or other PyTree leaves, and `__call__` is written like an ordinary Python forward method. Because the module is a PyTree, it passes through `jax.jit`, `jax.grad` and `jax.vmap` without adapters. Equinox adds filtered APIs for transformations, allowing selected leaves to be transformed or frozen, plus PyTree manipulation routines and runtime error primitives that catch shape or value problems during tracing. The library targets Python 3.10 or newer and is compatible with other JAX libraries, so models can be combined with Optax optimisers or JAX-native code without a conversion layer.

## Ecosystem Position

Equinox overlaps with Flax and Haiku as a JAX module library, but its module system is thinner: it does not own optimisers, trainers or a full model zoo, and it emphasises interoperability with raw JAX. Flax is a closer comparison for teams wanting an established, Google-associated JAX framework; Equinox offers PyTorch-like syntax and PyTree manipulation that some researchers prefer. Optax handles optimisation for both. The relationship is complementary rather than competitive at the update step, and JAX itself remains the array and transform runtime beneath them.

## Getting Started

```bash
pip install equinox
```

```python
import equinox as eqx
import jax
import jax.numpy as jnp

class Linear(eqx.Module):
    weight: jax.Array
    bias: jax.Array

    def __call__(self, x):
        return self.weight @ x + self.bias
```

Start with the CNN-on-MNIST example in the documentation to see parameter initialisation with a PRNG key, `jax.jit`, `jax.grad` and `jax.vmap` working on the same module.

## Key Use Cases

1. **Custom JAX model**: define a model as a small PyTree class and apply JAX transforms without adopting a full framework.
2. **Filtered updates or freezing**: use filtered transformation APIs to train some leaves while holding others fixed during fine-tuning or probing.
3. **PyTree state handling**: manipulate nested model and optimizer state with Equinox utilities instead of writing tree traversal code by hand.
4. **Research prototypes**: keep model code close to JAX primitives so experiments can switch between custom loops and other libraries.

## Strengths

- Modules remain ordinary JAX PyTrees, so compatibility with `jit`, `grad` and `vmap` is direct.
- PyTorch-like class syntax makes parameterised models easy to read for newcomers to JAX.
- Filtered transforms and PyTree utilities cover advanced workflows without adding a runtime layer.
- The library is lightweight and can be combined with Optax and other JAX libraries.

## Limitations

- It is a library, not a complete training framework; optimisers, data loaders and checkpointing must come from Optax or other packages.
- Teams wanting batteries-included training loops, pretrained models or a large layer catalogue may find Flax plus its ecosystem more complete.
- Writing JAX-native code still requires functional thinking about PRNG keys, immutability and compilation; Equinox reduces boilerplate but does not remove those concepts.
- This review did not run a model, and the last recorded repository push was 2026-10-25; confirm current activity before relying on it for a new long-term project.

## Relation to the Arsenal

Equinox is a library-phase entry in the framework vertical alongside Flax, JAX and Optax. Use it with JAX when small, transparent module and PyTree abstractions are wanted; pair it with Optax for gradient updates. Flax is the more established high-level peer to compare when choosing a JAX model library, while JAX itself supplies the runtime beneath both.

## Resources

- [GitHub repository](https://github.com/patrick-kidger/equinox)
- [Equinox documentation](https://docs.kidger.site/equinox)
- [CNN on MNIST example](https://docs.kidger.site/equinox/examples/mnist/)
