# Full review and entry-page fix — 2026-12-26

## Summary

- Promoted all 1,231 entries that were `draft` to `enrichment_status: reviewed` on 2026-12-26. No draft entries remain (0).
- Catalogue status after the review: 2,153 entries — 2,100 reviewed, 23 verified, and 30 generated structural pages without an `enrichment_status` field (28 tools hub pages and 2 digest pages).
- Fixed the entry pages so direct visits and the preview modal's full-entry link show the complete article: Getting Started, Use Cases, Strengths, Limitations, Resources, and all other sections.

## Draft review

Fifty review slices covered the 1,231 drafts (20–30 entries per slice) in four agent batches. Each slice owned disjoint files and wrote its own result record. Every promoted entry has:

- `enrichment_status: reviewed`
- `last_reviewed: 2026-12-26`
- `reviewed_by: ai-assisted` on tools and projects (the only schemas that allow this field)
- `enrichment_notes` with the official source and at least one independent third-party source (where the schema allows notes; architectures and trending do not have an `enrichment_notes` field, so their review is recorded by `last_reviewed` and, for architectures, `tradeoffs_as_of: 2026-12-26`).

Reviews were source-based, not hands-on tests. Limitation fields stay truthful: 4 theoretical tips, 18 benchmarks with ambiguous protocols, 4 untested build examples, and 2 community-reported observability entries remain `reviewed` with the limitation recorded in their notes. `TAXONOMY.md` and the mechanical promotion script comment were updated to state that manual review may mark these reviewed after confirming the limitation; `verified` still requires hands-on or independent production confirmation.

### QA fixes during the review

- Corrected stale or mismatched titles, people profiles, lifecycle statuses, and a few metadata counts where the live sources confirmed a correction (for example Pita and MedQADe titles, Humanloop/OpenAI Evals/Vellum/Jules/Tabby lifecycles, and OpenAlex citation counts).
- Replaced dead links in review notes and encoded endpoint URLs correctly; removed the remaining stale "draft" wording from body footers.
- Trimmed `sandbox-model-generated-code-execution.md` back under the 400-word tip limit.
- Pruned four resolved entries from `docs/editorial-baseline.json` (450 remain).
- Refreshed the digest and enrichment queue: 2,123 done / 30 queued; the 30 queue items are the generated structural pages listed above, not draft entries.
- `c-eval` still emits the pre-existing non-fatal reference warning (deprecated with no alternatives field).

## Independent spot-check

Two independent QA passes now cover all 1,231 promoted entries. The first pass used 11 fresh agents on a stratified sample of 252 promoted entries (about 20%) covering every vertical and fixed 98 weak or misleading entries; the second pass used 41 fresh agents to check the remaining 979 promoted entries in 41 disjoint slices and fixed 540 files. No entry needed follow-up in either pass. Main issues: auto-generated directory profiles and scorecards, AI-generated or affiliate reviews, Hugging Face Papers and other paper mirrors treated as independent evidence, vendor pages labeled as independent, stale citation counts, wrong paper IDs or authorship credits, dead or moved URLs, stale draft footers, and URLs with trailing punctuation. Changed-link checking after the second pass found 0 broken URLs across 1,804 URLs in 540 files; 16 punctuation-glued URLs from the first pass were cleaned earlier. Two resolved editorial findings were fixed and nine resolved baseline entries were pruned (440 remain). Details: [SPOTCHECK.md](./SPOTCHECK.md).

## Website fix

Root cause: entry URLs are pre-rendered with the full article, but React replaced the pre-rendered article with the catalogue and opened `PreviewModal`. That modal only contains verdict fields (best when, avoid when, pricing, review). Its "Read the full entry — Getting Started, use cases, strengths" link pointed at the same URL, which reopened the same modal. The full article was therefore unreachable through the normal UI.

Changes:

- Added `web/src/components/EntryPage.tsx`, which loads the full collection data and renders the complete article body for `/{collection}/{id}/` routes, with a back link and loading/not-found states.
- `web/src/main.tsx` mounts `EntryPage` for entry routes and keeps `App` for catalogue and collection-root routes.
- `PreviewModal.tsx` forces a real navigation/reload when the entry link equals the current pathname.
- Added the article styles to `web/src/styles/globals.css`, added `body_html`/`body_text` to `EntryItem`, and added two `EntryPage` tests in `web/src/components/EntryPage.test.tsx`.

## Verification

- `pnpm run ci` (after regeneration): all 8 validation gates, duplicate check, count check, tool facet guides, by-job tables, migration gates, Node tests, web tests, and `generate:all` pass at 2,153 entries.
- `node scripts/validate-editorial-quality.js --all` passes with the pruned baseline (450 suppressed findings, no new findings).
- `node scripts/check-generated-fresh.js` passes.
- Changed-link checks after both passes: 0 broken URLs (first pass: 2,043 checked, 718 skipped by host cap; second pass: 1,804 URLs in 540 files, 1,027 contacted, 775 skipped by host cap; soft warnings only).
- Web build and tests pass: 10 test files / 64 tests, and 2,153 entry pages are generated in `web/dist`.

## Known limits

- Evidence checks were source reviews (official docs/paper/repo plus an independent third-party source), not hands-on installs, runs, or reproductions. The notes and result records state this; entries that were already `verified` were not downgraded or changed.
- Some independent pages block automated clients (403); those were checked through the browser reader or replaced with accessible sources.
- The 30 structural pages remain outside the enrichment queue scope; they are generated hub/digest pages, not evidence-reviewed catalogue entries.
