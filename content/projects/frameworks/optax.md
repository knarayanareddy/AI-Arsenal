---
id: optax
name: Optax
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "Composable gradient processing and optimisation library for JAX, with optimisers, schedules, losses and update transforms"
github_url: "https://github.com/google-deepmind/optax"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Google DeepMind"
tags: [jax, training, efficiency]
maturity: production
cost_model: open-source
github_stars: 2391
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-23"
docs_url: "https://optax.readthedocs.io"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "JAX gradient-transformation library supplying composable optimisers, schedules, losses and update rules"
best_for:
  - "You train models in JAX and need composable optimiser and gradient transformations that fit functional grad-based update loops."
  - "You want to build a custom optimiser from small chainable transforms, loss functions and learning-rate schedules instead of subclassing a monolithic trainer."
avoid_if:
  - "You do not use JAX; Optax is built around JAX arrays and PyTree gradient structures."
  - "You need a full training loop, checkpoint manager or experiment tracker; Optax handles gradient updates and leaves orchestration to other libraries."
upstream_dependencies: []
downstream_consumers: []
alternatives: [jax-ml-jax, equinox, google-flax]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (2,392 stars, pushed 2026-12-23, Apache-2.0, Python). Independent: CMU tutorial (https://kitchingroup.cheme.cmu.edu/differentiable-flowsheets/jax-tutorials/08_optax_optimizers.html) confirms GradientTransformation chain, init/update, apply_updates and schedules. No JAX training run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Optax is a gradient processing and optimisation library for JAX maintained by Google DeepMind. It treats an optimiser as a chain of small gradient transformations with state, rather than a monolithic class. The package includes standard optimisers, loss functions, learning-rate schedules and update helpers for model training, and it began as the `jax.experimental.optix` prototype before moving to a standalone project.

## Why it's in the Arsenal

JAX's functional style makes optimisers look different from PyTorch's stateful `optimizer.step()` objects. Optax is the standard answer to that difference: initialise state from parameters, compute gradients with `jax.grad`, call `optimizer.update`, then apply the returned updates. Cataloguing it beside JAX, Flax and Equinox explains the update half of a JAX training loop that those frameworks often leave to a separate library.

## Architecture

An Optax optimiser is a `GradientTransformation` API pairing an `init` function with an `update` function. `optimizer.init(params)` returns an `opt_state` PyTree for the model parameters; after `jax.grad` produces gradients, `optimizer.update(grads, opt_state)` returns updates and a new state, and `optax.apply_updates(params, updates)` produces the next parameters. Transformations compose through `optax.chain`, so clipping, scaling, masking, schedules and an inner optimiser such as `optax.adam` can be stacked in one explicit order. Loss helpers such as `optax.l2_loss` live beside optimisers, and README states a preference for readable code matching standard equations over clever reuse. The library is designed as building blocks for research, not as a training-loop owner.

## Ecosystem Position

Optax overlaps with built-in optimisers in PyTorch and TensorFlow, but it is designed for JAX's functional PyTree system and composable transformations. It is complementary to JAX, Equinox and Flax: Equinox and Flax define models as PyTrees, JAX computes gradients, and Optax turns them into parameter updates. It competes with smaller JAX optimiser packages rather than with training frameworks, and it does not replace a trainer such as PyTorch Ignite for non-JAX workloads. Its wide adoption within DeepMind is a project-stated origin rather than an independent benchmark.

## Getting Started

```bash
pip install optax
```

```python
import optax
import jax
import jax.numpy as jnp

optimizer = optax.adam(learning_rate=1e-3)
params = {"w": jnp.ones((4,))}
opt_state = optimizer.init(params)
# grads = jax.grad(loss_fn)(params, xs, ys)
# updates, opt_state = optimizer.update(grads, opt_state)
# params = optax.apply_updates(params, updates)
```

Replace the commented loss call with a real objective and inspect shapes of `opt_state` leaves when composing a new chain.

## Key Use Cases

1. **Functional JAX training loop**: manage parameter updates in a hand-written loop around `jax.grad` and `jax.jit` with explicit optimizer state.
2. **Custom optimiser research**: combine gradient clipping, masking, schedules and base optimisers through `optax.chain` instead of subclassing a trainer.
3. **Model library integration**: supply optimisers and loss functions to Equinox or Flax models while keeping the training step in application code.
4. **Schedule experiments**: swap learning-rate schedules and update transformations without changing the model definition.

## Strengths

- Composable transformations make optimisation recipes explicit and easy to test piece by piece.
- Optimizer state is an ordinary PyTree, so it works with JAX transforms and checkpointing tools.
- The library covers many standard optimisers, losses and schedules in a small, readable package.
- Maintained by Google DeepMind and widely used in JAX research code.

## Limitations

- It is JAX-only; PyTorch and TensorFlow projects already have optimisers bundled and do not need Optax.
- It does not supply a training loop, data loader, metrics suite or experiment tracker, so a full training stack still requires additional libraries.
- Chained transformations produce nested optimizer state whose structure can be hard to inspect or migrate when a chain changes.
- The most recent research optimisers may need custom transforms or a newer release; this review did not run an optimisation step.

## Relation to the Arsenal

Optax is a library-phase entry in the framework vertical beside JAX, Equinox and Flax. Use it as the optimisation layer under Equinox or Flax models, and pair it with a JAX-native training loop or an evaluation library for the rest of the pipeline. Its composition model is a useful contrast to monolithic trainer APIs such as PyTorch Ignite.

## Resources

- [GitHub repository](https://github.com/google-deepmind/optax)
- [Optax documentation](https://optax.readthedocs.io)
- [Optimiser API reference](https://optax.readthedocs.io/en/latest/api/optimizers.html)
