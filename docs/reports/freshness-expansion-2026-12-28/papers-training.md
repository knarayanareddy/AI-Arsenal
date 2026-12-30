# Research / training-and-alignment slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folders:** `content/research/training-and-alignment/` and `content/research/foundational/`
- **Target:** 25 new entries. **Actual:** 25 new entries (all `enrichment_status: draft`, `added_date`/`last_reviewed` 2026-12-28, `added_by: repo-maintainer`).
- **Adopted from the interrupted attempt:** 19 untracked files left in `content/research/training-and-alignment/`; all 19 were checked, and three passed fixes for editorial findings (`li-2026-gaipo`, `liu-2026-rlpgr`, `xu-2026-value-flow-dpo`). **Added in this resume:** 6 new papers, all submitted 2026-12-22 through 2026-12-24.
- No existing tracked entries, generated files, scripts, schemas, tests, or other agents' files were edited. No commit, push, or generation command was run.
- No `foundational` entries were added; none of the candidates met the genuinely field-defining bar, so all 25 stay in `content/research/training-and-alignment/`.

## Entries written

All primary arXiv URLs were fetched on 2026-12-28. New papers were verified from the arXiv abstract page and arXiv metadata; the six new papers have no code link recorded on their arXiv page (the Limmer paper's comment references `https://github.com/YannickLimmer/perm-rl`, which returned HTTP 404 on 2026-12-28, so it is not recorded as available). Arslan's OSF data-and-code deposit (`https://osf.io/6bnz5`) was verified live. All checks are abstract-level; no code was run.

| ID | Path | Primary URL | arXiv posted | Verification note |
|---|---|---|---|---|
| `arslan-2026-diagnose-then-repair` | `content/research/training-and-alignment/arslan-2026-diagnose-then-repair.md` | https://arxiv.org/abs/2612.37014 | 2026-12-22 | New in resume; pre-registered DTR study; OSF code/data node live. |
| `chadha-2026-rlvr-extreme-ratings-olmo3` | `content/research/training-and-alignment/chadha-2026-rlvr-extreme-ratings-olmo3.md` | https://arxiv.org/abs/2612.33300 | 2026-12-20 | Adopted; metadata/abs checked; no code link. |
| `chen-2026-hi-opd` | `content/research/training-and-alignment/chen-2026-hi-opd.md` | https://arxiv.org/abs/2612.37194 | 2026-12-22 | Adopted; metadata/abs checked; no code link. |
| `correa-2026-rl-planning-recipes` | `content/research/training-and-alignment/correa-2026-rl-planning-recipes.md` | https://arxiv.org/abs/2612.36734 | 2026-12-22 | Adopted; metadata/abs checked; no code link. |
| `fan-2026-focalrl` | `content/research/training-and-alignment/fan-2026-focalrl.md` | https://arxiv.org/abs/2612.37570 | 2026-12-22 | Adopted; metadata/abs checked; code link recorded by author. |
| `gkountouras-2026-anchored-feedback` | `content/research/training-and-alignment/gkountouras-2026-anchored-feedback.md` | https://arxiv.org/abs/2612.36912 | 2026-12-22 | Adopted; metadata/abs checked; no code link. |
| `hou-2026-bpo-diversity-rlvr` | `content/research/training-and-alignment/hou-2026-bpo-diversity-rlvr.md` | https://arxiv.org/abs/2612.38168 | 2026-12-23 | Adopted; metadata/abs checked; no code link. |
| `jia-2026-isothermal-policy-gradients` | `content/research/training-and-alignment/jia-2026-isothermal-policy-gradients.md` | https://arxiv.org/abs/2612.34288 | 2026-12-21 | Adopted; metadata/abs checked; no code link. |
| `kim-2026-constitution-rlaif-moderation` | `content/research/training-and-alignment/kim-2026-constitution-rlaif-moderation.md` | https://arxiv.org/abs/2612.34794 | 2026-12-21 | Adopted; metadata/abs checked; no code link. |
| `li-2026-gaipo` | `content/research/training-and-alignment/li-2026-gaipo.md` | https://arxiv.org/abs/2612.40728 | 2026-12-24 | Adopted; Core Contribution expanded with benchmark/baseline detail; no code link. |
| `limmer-2026-outcome-rl-tool-checks` | `content/research/training-and-alignment/limmer-2026-outcome-rl-tool-checks.md` | https://arxiv.org/abs/2612.40924 | 2026-12-24 | New in resume; DojoGrant paired-simulation study; arXiv-listed GitHub URL returned 404; no code recorded. |
| `liu-2026-rlpgr` | `content/research/training-and-alignment/liu-2026-rlpgr.md` | https://arxiv.org/abs/2612.36261 | 2026-12-22 | Adopted; Core Contribution expanded with baseline/benchmark detail; no code link. |
| `mi-2026-coles` | `content/research/training-and-alignment/mi-2026-coles.md` | https://arxiv.org/abs/2612.40958 | 2026-12-24 | Adopted; metadata/abs checked; no code link. |
| `miele-2026-basil-1b` | `content/research/training-and-alignment/miele-2026-basil-1b.md` | https://arxiv.org/abs/2612.37545 | 2026-12-22 | New in resume; Basil 1B training recipe; no code link. |
| `prime-intellect-2026-intellect-4` | `content/research/training-and-alignment/prime-intellect-2026-intellect-4.md` | https://arxiv.org/abs/2612.35428 | 2026-12-21 | Adopted; metadata/abs checked; no code link. |
| `tang-2026-jupiter-self-distillation` | `content/research/training-and-alignment/tang-2026-jupiter-self-distillation.md` | https://arxiv.org/abs/2612.35406 | 2026-12-21 | Adopted; metadata/abs checked; no code link. |
| `wang-2026-cosd-user-feedback` | `content/research/training-and-alignment/wang-2026-cosd-user-feedback.md` | https://arxiv.org/abs/2612.35151 | 2026-12-21 | Adopted; metadata/abs checked; no code link. |
| `wang-2026-selective-post-training` | `content/research/training-and-alignment/wang-2026-selective-post-training.md` | https://arxiv.org/abs/2612.40610 | 2026-12-24 | New in resume; ZeRO-2 selective post-training study; Core Contribution includes results detail; no code link. |
| `weers-2026-cips` | `content/research/training-and-alignment/weers-2026-cips.md` | https://arxiv.org/abs/2612.36549 | 2026-12-22 | Adopted; metadata/abs checked; code link recorded by author. |
| `xie-2026-post-training-loops` | `content/research/training-and-alignment/xie-2026-post-training-loops.md` | https://arxiv.org/abs/2612.36244 | 2026-12-22 | New in resume; hybrid LLM post-training loops; no code link. |
| `xu-2026-cdup-agent-trajectories` | `content/research/training-and-alignment/xu-2026-cdup-agent-trajectories.md` | https://arxiv.org/abs/2612.38896 | 2026-12-23 | Adopted; metadata/abs checked; no code link. |
| `xu-2026-value-flow-dpo` | `content/research/training-and-alignment/xu-2026-value-flow-dpo.md` | https://arxiv.org/abs/2612.34066 | 2026-12-21 | Adopted; Core Contribution expanded with experiment/baseline detail; no code link. |
| `yao-2026-multilingual-alignment-paradox` | `content/research/training-and-alignment/yao-2026-multilingual-alignment-paradox.md` | https://arxiv.org/abs/2612.36379 | 2026-12-22 | Adopted; metadata/abs checked; no code link. |
| `zhang-2026-reward-model-debiasing` | `content/research/training-and-alignment/zhang-2026-reward-model-debiasing.md` | https://arxiv.org/abs/2612.40318 | 2026-12-24 | New in resume; AP-Contrast reward-model debiasing; no code link. |
| `zhao-2026-nesterov-policy-optimization` | `content/research/training-and-alignment/zhao-2026-nesterov-policy-optimization.md` | https://arxiv.org/abs/2612.41057 | 2026-12-24 | Adopted; metadata/abs checked; code link recorded by author. |

## Rejected or deferred candidates

- `2612.36176` — *Human-Grounded User Dynamics for Evaluating and Training Tool-Calling Agents*: deferred to avoid overlap with the agents/evaluation slices.
- `2612.41009` — *Creating Music as a Go Player: a Process Reward Model of Music Generation*: deferred as a domain-specific music-generation paper, lower priority for this slice.
- `2612.41077` — *FactorLLM1.0 Technical Report*: deferred; specialised financial factor-mining report rather than a general training/alignment contribution.
- `2612.37417` — *Two-pass Trajectory Calibration for Post-training Quantization*: out of this slice; belongs to inference efficiency.
- `2612.40371` — *Continuous Diffusion Language Models Can Beat GPTs on Intelligence Tasks*: deferred to the architecture/efficiency slice.
- `2612.36208` — *DepthGate*: inference-time steering, not a training/alignment contribution.
- `2612.40271` — *Certified Robustness for Deep Reinforcement Learning: A Survey*: general deep-RL robustness survey, not LLM post-training.
- `2612.37546` — *Value Anchored Reinforcement Learning in Many-Agent Systems*: multi-agent RL theory outside the LLM training scope.
- Sibling agents' research entries and all 372 existing catalog arXiv IDs were checked; none of the 25 arXiv IDs collides with the existing catalog. arXiv API rate-limited one query with HTTP 429; the six new papers were verified through their arXiv abstract pages instead.

## Validation results

Run from the repository root on 2026-12-28 against the shared tree:

| Command | Result for this slice |
|---|---|
| `node scripts/validate-schema.js` | Exit 0; no findings on any of the 25 files. |
| `node scripts/validate-taxonomy.js` | Exit 0; no findings on any of the 25 files. |
| `node scripts/validate-structure.js` | Exit 0; no findings on any of the 25 files. |
| `node scripts/validate-internal-links.js` | Exit 1 globally for 3 broken links in sibling architecture files; no findings on this slice. |
| `node scripts/validate-editorial-quality.js --all` | Exit 1 globally for 2 findings in sibling retrieval papers (`chen-2026-handymem`, `sun-2026-adamem`); no findings on this slice. |
| `node scripts/check-duplicates.js` | Exit 0; no duplicate IDs. |
| `node scripts/validate-paths.js` | Exit 0; no findings on this slice. |
| `node scripts/validate-references.js` | Exit 0; no findings on this slice. |

External URL check for the six new entries and the Arslan OSF code link: all 12 arXiv abstract/PDF URLs plus `https://osf.io/6bnz5` returned HTTP 200 on 2026-12-28.

## Flags for the coordinator

- The Limmer arXiv comment lists code and data, but the linked GitHub URL `https://github.com/YannickLimmer/perm-rl` returned HTTP 404; the entry records `has_code: false`, `reproduction_status: no-code`, and notes the dead link.
- Arslan's OSF node `https://osf.io/6bnz5` is public and describes the frozen code/protocol deposit; `code_url` points there and `reproduction_status` is `code-available`, not independently reproduced.
- Wang et al.'s arXiv title has no space after the colon in metadata (`Post-Training:ZeRO-2`); the entry uses a normalised space after the colon.
- All six new entries use only declared taxonomy tags; tags that were not in `TAXONOMY.md` were removed or replaced.
- No `foundational` entries were added; the slice target was reached entirely with training-and-alignment papers.
