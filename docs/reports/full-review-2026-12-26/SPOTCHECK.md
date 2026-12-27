# Independent spot-check — 2026-12-26

## Summary

Two independent QA passes now cover all **1,231 promoted entries**.

- **First pass (2026-12-26):** 11 fresh agents sampled **252 entries** (about 20%) across all 11 verticals; **98 files fixed**, **0 entries left for follow-up**.
- **Second pass (2026-12-27):** 41 fresh agents checked the remaining **979 entries** in 41 disjoint slices; **540 files fixed**, **0 entries left for follow-up**.
- **0 draft entries** remain. The second-pass changed-link check found **0 broken URLs** across 1,804 URLs in 540 files (1,027 contacted, 775 skipped by host cap, 799 soft warnings).

## First pass — 252 entries

An independent QA pass reviewed **252 of the 1,231 promoted entries** across **all 11 verticals**. Eleven fresh agents each owned a disjoint, evenly spaced sample; they reopened every official and third-party source instead of trusting the prior notes.

Result: **98 files fixed**, **0 entries left for follow-up**, **0 drafts**. After the fixes, changed-link checking found 16 URLs with trailing punctuation (semicolons, periods, commas, colons); all were cleaned and the clean URLs returned HTTP 200. No remaining broken URLs.

### Sample by vertical (first pass)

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

### What the first-pass agents fixed

- Replaced auto-generated directory and AI-graded scorecard pages with live independent reviews, benchmarks, or established technical press (tools and projects).
- Replaced Hugging Face Papers mirror pages and other reposted abstracts with OpenAlex records, independent analyses, or implementation guides (research, tips, benchmarks).
- Removed vendor/own-README pages that were labeled as independent; added genuine third-party corroboration where missing (skills, tips, projects).
- Corrected stale citation counts, license wording, comparison conclusions, and "no independent review exists" body text that the original review missed.
- Added missing source links for three tips and fixed punctuation glued to URLs.
- Updated four architecture references with official or independent documentation.
- Pruned one resolved entry from `docs/editorial-baseline.json` after a boilerplate phrase was removed (449 remain).

### Patterns seen (first pass)

The main weakness in the first pass was source quality, not missing sources: auto-generated profile directories, Hugging Face Papers mirror pages treated as independent evidence, and vendor pages mislabeled as third-party reviews. Those were concentrated in tools, projects, and tips. Research entries also had several stale OpenAlex citation counts. The small verticals were mostly clean; the skills ecosystem entry had a vendor page mislabeled as independent.

### Verification (first pass)

- Notes checker for all 11 slices: 0 failing (schema fields, date, status, note length, completed-check wording, no gap markers, external sources).
- `validate-schema`, `validate-taxonomy`, `validate-structure`: pass at 2,153 entries.
- `validate-editorial-quality --all`: pass with the pruned baseline.
- Changed-link check after fixes: 0 broken URLs.
- `pnpm run ci`, generated-freshness check, web build, and web tests: pass after regeneration.
- No agent reported a file that needed a second pass.

## Second pass — remaining 979 entries (2026-12-27)

The remaining **979 promoted entries** — every promoted entry not in the first 252-entry sample — were split into 41 disjoint slices of 21–25 entries. Forty-one fresh agents owned one slice each and reopened official and third-party sources. Result: **540 files fixed**, **0 entries left for follow-up**.

### Sample by vertical (second pass)

| Vertical | Promoted entries | Checked in second pass | Fixed in second pass |
|---|---:|---:|---:|
| tools | 317 | 253 | 178 |
| tips-and-tricks | 247 | 197 | 105 |
| projects | 244 | 196 | 102 |
| research | 218 | 174 | 93 |
| benchmarks | 108 | 86 | 20 |
| community | 38 | 30 | 15 |
| skills | 28 | 22 | 8 |
| architectures | 15 | 11 | 11 |
| observability | 11 | 8 | 7 |
| build-examples | 4 | 2 | 1 |
| trending | 1 | 0 | 0 |
| **Total** | **1,231** | **979** | **540** |

The single trending entry was covered in the first pass.

### What the second-pass agents fixed

- Replaced auto-generated directories and scorecards, AI-generated summaries, affiliate or competitor pages mislabeled independent, vendor blogs, Hugging Face Papers / ArXivSignals / Emergent Mind mirrors, and unreviewed AI syntheses with verified independent reviews, benchmarks, OpenAlex records, or official documentation in every vertical.
- Corrected wrong paper IDs and misattributions, stale citation counts, star counts, community member counts, false authorship credits, license and lifecycle changes, dead or moved URLs, and stale "draft" body footers on reviewed entries.
- Tightened notes to match what each cited page supports; added missing official reference URLs; relabeled vendor documentation as primary or supplementary evidence instead of independent; added verified external references to architecture entries that had only internal links.
- Fixed two editorial findings created by removing boilerplate: restored result detail in the Core Contribution of `dao-2022-flashattention.md` and removed the hosted-only contradiction in `portkey.md`. Pruned nine resolved entries from `docs/editorial-baseline.json` (440 remain).
- Cleaned 65 files where punctuation was glued to URLs, then rechecked every changed URL.

### Patterns seen (second pass)

The dominant weakness was again source quality, at larger scale: pay-for-placement or auto-generated tool directories and scorecards, AI-generated or machine-summarized review pages, vendor or competitor blogs presented as independent evidence, and paper mirrors (Hugging Face Papers, ArXivSignals, Emergent Mind) treated as independent sources. Research entries carried many stale OpenAlex citation counts and wrong paper IDs. Tips often cited vendor documentation as independent or overstated what a paper reported. Several people profiles had false paper credits or stale affiliations. Benchmarks and small verticals had fewer but real issues, mostly AI-authored review pages and weak aggregator pages.

### Verification (second pass)

- Notes checker for all 41 slices: 0 failing.
- `validate-schema`, `validate-taxonomy`, `validate-structure`: pass at 2,153 entries.
- `validate-editorial-quality --all`: pass at 2,153 entries with 440 baseline entries.
- Changed-link check after fixes: 0 broken URLs across 1,804 URLs in 540 files (1,027 contacted, 775 skipped by host cap, 799 soft warnings: 775 host-cap, 16 redirect, 3 http-soft, 3 transient, 2 placeholder-in-prose).
- `pnpm run ci`, generated-freshness check, web build, and web tests: pass after regeneration.
- No agent reported a file that needed follow-up.

Per-slice lists, result JSONs, and `manifest.json` for both passes are kept in `spotcheck/slices/`, `spotcheck/results/`, and `spotcheck/second-pass/`. `spotcheck/second-pass/BRIEF.md` and `spotcheck/check-notes.mjs` were temporary review helpers and were removed before commit.
