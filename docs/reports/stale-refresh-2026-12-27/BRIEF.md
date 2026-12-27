# Stale-content refresh brief — 2026-12-27

Shared instructions for all review agents. Read this file completely before editing.

## Goal

Refresh and check every catalogue entry whose `last_reviewed` (or fallback date) is older than 60 days as of 2026-12-27. A refresh means: re-read the entry, verify its primary source live, correct stale facts and links, and record the review. It is a source-based review, not a hands-on install or test. Never invent facts.

## Workspace and scope

- Repo root: `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal`
- Branch: `refresh/stale-60d-2026-12-27` (already checked out). Do not switch branches, commit, push, or open PRs.
- All agents share one working tree. Edit only the files listed in your slice file. Create only your own result file at `docs/reports/stale-refresh-2026-12-27/results/<slice>.md`.
- Never edit generated files or folders (`data/`, `web/`, `_index.md`, `CONTENT.md`, `schemas/`, `scripts/`, `TAXONOMY.md`, `docs/editorial-baseline.json`), or another slice's files or report.
- Do not run `pnpm run generate*`, `pnpm run ci`, validators, or tests. The coordinator regenerates and validates the combined tree after all slices finish.
- Your slice file is `/tmp/stale-refresh/slices/<slice>.json`. It lists `id`, `type`, `path`, and the old `last_reviewed` for each entry you own (about 23–25 entries).

## Review date and fields

Use the review date **2026-12-27** everywhere a date is required.

- `last_reviewed`: set to `"2026-12-27"` when you re-read the entry and completed the check (see "Unreachable sources" for exceptions).
- `reviewed_by`: set `ai-assisted` on `project` and `tool` entries (the only schemas that allow it). Leave it unchanged otherwise.
- `enrichment_status`: keep `reviewed` or `verified` as it is. Do not downgrade a `verified` entry, and do not promote `reviewed` to `verified`.
- `enrichment_notes` (allowed on project, tool, research/paper, benchmark, tip, community, build-example, observability; NOT on architecture, trend, guide): replace or shorten to a dated note under the schema limit (400 chars for project/tool/research/benchmark/tip; 600 for community/build-example/observability). Start with `Refreshed 2026-12-27:` and state what you checked and what changed, plus `Source-based check; no hands-on run.` Keep it under the limit.
- `architecture`: set `tradeoffs_as_of: "2026-12-27"` and `last_reviewed: "2026-12-27"`.
- `community`: set `last_checked: "2026-12-27"` and `last_reviewed: "2026-12-27"`. Update `activity_evidence` with current facts when you have them; the validator fails if `last_checked` predates `last_reviewed`.
- Body footer: if the file ends with `*Last reviewed: YYYY-MM-DD by @maintainer.*`, update the date to `2026-12-27`. Remove stale "draft" wording if you see it.
- Do not change `id`, filename, `added_date`, `added_by`, or unrelated formatting. Make targeted edits; keep YAML valid and quote date strings.

## What to verify by entry type

Fetch the primary source live. Use `curl` and web tools. For GitHub repos, a helper script is available:

```bash
node /tmp/stale-refresh/probe-repos.mjs /tmp/stale-refresh/slices/<slice>.json > /tmp/stale-refresh/<slice>-repos.jsonl
```

It prints one JSON line per entry with `ungh.cc` metadata (stars, pushedAt, canonical repo name, description) and the GitHub page status (archived, final URL after redirects, license). It can take a minute for 25 entries; run it once per slice and read the output.

- **project**: confirm the repo resolves (follow redirects; update `github_url` if renamed/moved). Update `github_stars` and `last_commit` (`YYYY-MM-DD` from pushedAt). If archived, set `status: archived` and state the archival in the body/limitations. Verify `license` (SPDX) against the GitHub page when it is clearly wrong. Fix dead or moved `docs_url`/`demo_url`/`paper_url`, stale star counts or dates in "Buzz & Reception", and maintenance claims in Limitations. If the repo is deleted/unavailable with no successor, keep the entry, set `status: deprecated` and record the finding honestly in the body and notes.
- **tool**: verify `url`, `docs_url`, `github_url` resolve and match the product. Check `cost_model`, `pricing_detail`, `free_tier`, `free_tier_limits`, `self_hostable`, `open_source` against the official pricing/docs page. Check whether the product was renamed, shut down, or archived; update `status` and prose if so. Do not change `verdict` unless evidence clearly contradicts the rationale.
- **paper** (research): verify the arXiv record (title, authors, year, `arxiv_id`, links) with `https://export.arxiv.org/api/query?id_list=<id>`. Fix broken `arxiv_url`/`pdf_url`/`code_url`. Do not invent citation counts; leave them unless you have a verified source.
- **benchmark**: verify leaderboard URLs, reference-paper links, and status. Fix dead/moved links and wrong project/harness references. Update `enrichment_notes`.
- **tip**: verify source URLs and tool/API claims still hold. Fix dead links and stale commands or defaults only with evidence.
- **community**: verify the URL resolves, check whether the event/community is still active, and update `activity_level`, `activity_evidence`, `last_checked`, and date-sensitive prose (for example next event dates) when the live page shows it.
- **build-example**: verify `repo_url`, prerequisites and stack links; note if upstream moved or changed.
- **observability**: verify related tool/project links and stated signals; update notes.
- **architecture / trend**: verify that named tools and links still exist and the tradeoffs are current; set the date fields. Do not rewrite the analysis without evidence.

## Unreachable sources

Retry once, then try the `read_url` or `web_search` tool. If the source is still unreachable (403, timeout) and you cannot verify via another reliable source, leave the factual fields unchanged, record the URL and status in the result file, and keep the old `last_reviewed` so the entry stays on the backlog. Do not bump the review date for an unchecked source.

## Reporting

Write `docs/reports/stale-refresh-2026-12-27/results/<slice>.md` with:

1. A one-line summary: total entries, refreshed, source-unreachable, notable corrections count.
2. A table or list for every entry: `path` — what changed (or "date/notes only" or "unreachable: URL (HTTP xxx), left unchanged").
3. A short "Notable corrections" section for substantive fixes (renamed repos, archived projects, wrong licenses, dead links removed, pricing changes, closed products).
4. A "Sources unreachable" section, if any.

Keep the report concise; it is evidence for the coordinator, not prose for the website.

## Quality bar

Only change a factual claim when the live source supports the change. Keep diffs minimal and focused on accuracy, freshness, and dates. A short, honest refresh is better than a large speculative rewrite.
