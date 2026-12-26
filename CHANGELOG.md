# Changelog

All notable changes to AI Arsenal are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Security

- Hardened GitHub Actions workflows: SHA-pinned all third-party actions, added explicit `permissions:` scopes, removed direct-to-main auto-commit in `manual.yml`.
- Hardened link checker: SSRF protection (private/loopback/link-local IPs blocked), per-host amplification cap, redirect chain re-validation, max URL length enforced.
- Hardened generated `body_html`: explicit sanitization with `sanitize-html` allowlist (defeats the removed `remark-html` sanitize option).
- Hardened GitHub star updater: required token in CI, file lock for concurrency, cache validation, auto-recompute of `trending_score`.
- Removed fake CODEOWNERS handles (every rule pointed at non-existent users); replaced with the real BDFL handle.

### Added

- `.github/dependabot.yml` for weekly npm + GitHub Actions updates with grouped PRs and security-sensitive packages ignored.
- `.github/workflows/codeql.yml` for weekly JavaScript static analysis.
- `.github/workflows/scorecard.yml` for OSSF Scorecard compliance.
- `.github/workflows/release.yml` for manual release tagging.
- `scripts/utils/network-guard.js` — SSRF-safe URL parsing and DNS resolution.
- `scripts/utils/cache-guard.js` — cache sanity checks.
- `scripts/utils/html-sanitizer.js` — explicit HTML sanitization.
- `tests/` — Node `node:test`-based unit tests for every validator.
- `docs/policies/redteam-audit.md` — full audit log.
- `docs/policies/branch-protection.md` — required GitHub branch settings.
- `docs/policies/security-disclosure.md` — vulnerability disclosure policy.
- `docs/policies/continuity.md` — single-maintainer bus-factor mitigation.
- `docs/release-process.md` — how to cut a release.
- `meta/security-best-practices.md` — guidance for AI agents consuming AI Arsenal.

### Changed

- `update-star-counts.js` recomputes trending score (previously required a separate run).
- `create-link-issues.js` deduplicates within a run and respects `BROKEN_LINK_ISSUE_LIMIT`.
- `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CODEOWNERS`, PR template, issue templates hardened.

### Fixed

- Stored XSS in generated `body_html` (`remark-html` sanitize option is no-op in v14+).
- Bypass of CODEOWNERS due to non-existent handles.
- SSRF amplification vector in link checker.

## [2026-11]

### Other

- Merge pull request #142 from knarayanareddy/chore/daily-curation-2026-11-27
- Merge pull request #141 from knarayanareddy/chore/daily-curation-2026-11-24
- Merge pull request #140 from knarayanareddy/chore/daily-curation-2026-11-22
- Merge pull request #139 from knarayanareddy/chore/daily-curation-2026-11-21
- Merge pull request #138 from knarayanareddy/chore/daily-curation-2026-11-20
- Merge pull request #137 from knarayanareddy/chore/daily-curation-2026-11-16
- Merge pull request #136 from knarayanareddy/chore/daily-curation-2026-11-15
- Merge pull request #135 from knarayanareddy/chore/daily-curation-2026-11-13
- Merge pull request #134 from knarayanareddy/chore/daily-curation-2026-11-11
- Merge pull request #133 from knarayanareddy/chore/daily-curation-2026-11-10
- Merge pull request #132 from knarayanareddy/chore/daily-curation-2026-11-07
- Merge pull request #131 from knarayanareddy/chore/daily-curation-2026-11-06
- Merge pull request #130 from knarayanareddy/chore/daily-curation-2026-11-05
- Merge pull request #128 from knarayanareddy/chore/daily-curation-2026-11-02
- Merge pull request #127 from knarayanareddy/chore/daily-curation-2026-11-01

### Maintenance

- chore: daily curation (2026-11-27)
- chore: daily curation (2026-11-24)
- chore: daily curation (2026-11-22)
- chore: daily curation (2026-11-21)
- chore: daily curation (2026-11-20)
- chore: daily curation (2026-11-16)
- chore: daily curation (2026-11-15)
- chore: daily curation (2026-11-13)
- chore: daily curation (2026-11-11)
- chore: daily curation (2026-11-10)
- chore: daily curation (2026-11-07)
- chore: daily curation (2026-11-06)
- chore: daily curation (2026-11-05)
- chore: daily curation (2026-11-02)
- chore: daily curation (2026-11-01)

## [2026-10]

### Other

- Merge pull request #126 from knarayanareddy/chore/daily-curation-2026-10-30
- Merge pull request #125 from knarayanareddy/chore/daily-curation-2026-10-29

### Maintenance

- chore: daily curation (2026-10-30)

