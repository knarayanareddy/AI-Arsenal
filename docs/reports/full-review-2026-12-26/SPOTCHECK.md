# Independent spot-check — 2026-12-26

## Summary

An independent second-pass QA reviewed **252 of the 1,231 promoted entries** (about 20%) across **all 11 verticals**. Eleven fresh agents each owned a disjoint, evenly spaced sample; they reopened every official and third-party source instead of trusting the prior notes.

Result: **98 files fixed**, **0 entries left for follow-up**, **0 drafts**. After the fixes, changed-link checking found 16 URLs with trailing punctuation (semicolons, periods, commas, colons); all were cleaned and the clean URLs returned HTTP 200. No remaining broken URLs.

## Sample by vertical

| Vertical | Promoted entries | Spot-checked |
|---|---:|---:|
| tools | 317 | 64 |
| tips-and-tricks | 247 | 50 |
| projects | 244 | 48 |
| research | 218 | 44 |
| benchmarks | 108 | 22 |
| community | 38 | 8 |
| skills | 28 | 6 |
| architectures | 15 | 4 |
| observability | 11 | 3 |
| build-examples | 4 | 2 |
| trending | 1 | 1 |
| **Total** | **1,231** | **252** |

## What the independent agents fixed

- Replaced auto-generated directory and AI-graded scorecard pages with live independent reviews, benchmarks, or established technical press (tools and projects).
- Replaced Hugging Face Papers mirror pages and other reposted abstracts with OpenAlex records, independent analyses, or implementation guides (research, tips, benchmarks).
- Removed vendor/own-README pages that were labeled as independent; added genuine third-party corroboration where missing (skills, tips, projects).
- Corrected stale citation counts, license wording, comparison conclusions, and "no independent review exists" body text that the original review missed.
- Added missing source links for three tips and fixed punctuation glued to URLs.
- Updated four architecture references with official or independent documentation.
- Pruned one resolved entry from `docs/editorial-baseline.json` after a boilerplate phrase was removed (449 remain).

## Patterns seen

The main weakness in the first pass was source quality, not missing sources: auto-generated profile directories, Hugging Face Papers mirror pages treated as independent evidence, and vendor pages mislabeled as third-party reviews. Those were concentrated in tools, projects, and tips. Research entries also had several stale OpenAlex citation counts. The small verticals were mostly clean; the skills ecosystem entry had a vendor page mislabeled as independent.

## Verification

- Notes checker for all 11 slices: 0 failing (schema fields, date, status, note length, completed-check wording, no gap markers, external sources).
- `validate-schema`, `validate-taxonomy`, `validate-structure`: pass at 2,153 entries.
- `validate-editorial-quality --all`: pass with 449 baseline entries.
- Changed-link check after fixes: 0 broken URLs.
- `pnpm run ci`, generated-freshness check, web build, and web tests: pass after regeneration.
- No agent reported a file that needed a second pass.

Temporary files: the per-slice lists and result JSONs stay in `spotcheck/slices/` and `spotcheck/results/` as the audit trail.
