# Deferral Register — items that need external resources

This register lists review items that **cannot be completed honestly from
inside this repository**. Each entry states what was asked, why it is
deferred, what the repository already does instead (no stubs, no fake
placeholders), and the concrete external action that unblocks it. Items
leave this register when they are actually done.

Last reviewed: 2026-12-14 (end-to-end review roadmap, Phase 1/2).

## Active deferrals

| Item | Why it can't be done in-repo | Closest thing already shipped | Unblocks when… |
| --- | --- | --- | --- |
| **Custom response headers** (HSTS, X-Frame-Options, Permissions-Policy, CSP as a header) | GitHub Pages serves static files and does not allow header configuration | CSP ships as a `<meta http-equiv>` on every generated page (PR #167) | The site moves to a host with header config (Cloudflare Pages, Netlify, …) |
| **Custom domain / DNS** | Registering and pointing DNS is an external registrar operation | Canonical URLs use the GitHub Pages origin; `og:url`/`canonical` derive from it | A domain is purchased and DNS is pointed at the host |
| **Privacy-friendly analytics** | Choosing and provisioning an analytics provider (Plausible, Umami, …) requires an account and a decision about visitor privacy | None added deliberately — no tracker ships without that decision | A provider is chosen and its snippet/account exists |
| **Hosting migration** (off GitHub Pages, if desired) | Migration decision + credentials live outside the repo; the current deploy workflow works | `deploy-pages.yml` builds and publishes on every merge; CI is green | The maintainer decides to move and has target credentials |
| **Human reviewer recruitment** | Reviewers are people; no amount of repository work substitutes for them | Full editorial stack for when they arrive: published [rubric](editorial-rubric.md) + 90-day SLA, [provenance disclosure](provenance.md) with per-entry `reviewed_by` semantics, reviewer credit path in the [contributor guide](contributor-guide.md#review-an-existing-entry) | An external human opts in — they are then credited by GitHub username in `reviewed_by` |

## Carried sub-deferrals (smaller, still external or deliberately parked)

| Item | Status |
| --- | --- |
| Digest email dispatch | Needs a mail-sending service (external). RSS (`web/public/feed.xml`) ships today. |
| Collapse-drafts toggle | Parked — status pills already mark drafts; revisit if draft volume annoys readers. |
| Remote MCP endpoint | Needs hosting for a remote server (external); `llm-agent-guide.md` covers file-based use. |
| Per-entry OG screenshots | Needs a rendering service in CI (external asset pipeline). |
| Enrichment-report hub scoping | Parked — the queue exists (`data/enrichment-report.json`); scoping per-hub is backlog polish. |

## Rules

1. **No stubs.** A deferred feature must not appear half-wired (fake
   buttons, placeholder numbers, dead config). Either it works or it is
   absent with a note here.
2. **Every entry names its unblock condition** so deferral is a checklist,
   not a graveyard.
3. When an external resource arrives, the corresponding PR closes the
   entry here in the same change.
