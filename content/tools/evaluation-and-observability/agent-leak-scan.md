---
id: agent-leak-scan
name: Agent Leak Scanner
type: tool
job:
  - security-and-guardrails
description: Client-side Python CLI and browser workbench that scans Cursor, Claude Code, Codex and Windsurf transcripts for leaked secrets
url: https://tools.imuxuan.com/agent-leak-scan/
cost_model: freemium
pricing_detail: "Free MIT CLI and browser workbench; self-serve redaction/MCP kit $19 (¥69); async triage $29-$99; B2B audits from $999."
tags:
  - security
  - local
  - agents
  - new-arrival
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "Free MIT Python CLI and browser workbench; premium redaction kit, triage and audits are paid."
self_hostable: true
open_source: true
source_url: https://tools.imuxuan.com/agent-leak-scan/agent-leak-scan.py
docs_url: https://tools.imuxuan.com/agent-leak-scan/
github_url: null
alternatives: []
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Fast, private scan for a real agent-log leak surface; MIT CLI is useful, but traction is small and the vendor's exposure multiples are self-reported."
status: active
phase: evaluation-and-observability
audience:
  - prototype
  - production
best_when:
  - "You have used Cursor, Claude Code, Codex, Antigravity or Windsurf on a machine and want a quick local check for tokens, keys or database passwords left in transcripts."
  - "You need a masked audit report in HTML, JSON or SARIF for a security review without uploading transcript files to a cloud service."
  - "You want a synthetic canary demo before scanning real logs, so you can confirm which transcript locations are found without exposing live secrets."
avoid_when:
  - "You need a fleet-wide secrets programme with central policy, scheduled scanning and remediation tracking; the free tool is a local one-shot scan and the paid options are kits or consulting."
  - "You cannot verify the client-side claim or run unreviewed scripts; the service says nothing is uploaded, but that claim was not independently tested here and the tool is designed to read sensitive local logs."
  - "You need coverage of every coding agent or every secret type; the page names five clients and exports findings for review, while redaction rules and extra kits are part of the paid tier."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: tools.imuxuan.com/agent-leak-scan, FAQ/pricing, downloadable Python CLI; Show HN 2026-12-23 (8 points). MIT CLI scans local Cursor/Claude Code/Codex logs with Python stdlib; premium kit $19+. Vendor's 768.8x figure is self-reported; no hands-on run."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51016998
    date: "2026-12-23"
    description: "Show HN launch: 8 points and one top-level comment on 2026-12-23."
---

## Overview

Agent Leak Scanner is a free, client-side tool for checking whether AI coding agents left credentials in local transcript files. The package is a Python 3 script with no third-party dependencies, plus a browser workbench for dropping local transcript files. It auto-discovers data from Cursor, Claude Code, Codex, Antigravity and Windsurf; for Cursor's SQLite store it uses a read-only online backup. The scan looks for GitHub PATs, cloud keys, database passwords and bearer tokens, masks what it finds, and exports HTML, JSON or SARIF 2.1.0 reports. The page launched on Hacker News on 2026-12-23 and offers paid redaction, triage and audit services alongside the free MIT CLI.

## Why It's in the Arsenal

The security risk is specific: an agent's shell commands and MCP tool results can contain environment variables or credentials that were never typed into the prompt, and those results are persisted in local JSONL and SQLite transcripts. A developer who wants to know whether a laptop is affected can run a local scan in about 10 seconds instead of waiting for a central security team. The tool's local-first design also matters for incident response: a report can be produced without copying raw logs to a vendor. The evidence is limited, though. The vendor's 700x and 768.8x spillover figures are self-reported, the client-side no-upload claim was not independently verified here, and the free CLI is a one-shot scanner rather than continuous protection.

## Key Features

- Python 3 standard-library CLI with zero third-party dependencies; the page shows a 10-second local run and a synthetic `--demo` mode.
- Auto-discovery of local transcripts from Cursor, Claude Code, Codex, Antigravity and Windsurf, including a read-only SQLite online backup for Cursor's database.
- A browser audit workbench that processes dropped `.jsonl`, `.json`, `.log` and `.md` files without uploading them.
- Masked findings with severity and an exposure score; export to CISO-oriented HTML, JSON and SARIF 2.1.0.
- A paid self-serve kit with a 44-rule redaction engine for checksum-validated formats such as Luhn, CN ID, KSA PDPL and IBAN, plus MCP and SQLite backup scripts.
- Paid async triage ($29 priority direct message or $99 call) and B2B audits from $999 for teams deploying internal MCP servers, according to the page.

## Architecture / How It Works

The free scanner is a single Python file downloaded from the product page. When run, it looks in the standard local data locations for the supported agents and reads their transcript files; Cursor's SQLite database is opened through a read-only online backup so the live file is not changed. Pattern and checksum detectors match credential-like strings, then the results are masked before they are written into a report. The browser workbench moves the same idea into the tab: the user selects local files, the page reads them with the browser File API and performs the audit client-side. The page also offers a Rust `chat-memory-mcp scan` command and a paid kit that installs redaction rules and backup scripts. The scan is a local audit; nothing in the free CLI installs continuous runtime guardrails on the agent, which is why the page offers a separate redaction kit and audit service.

## Getting Started

The page gives the download and run commands directly:

```bash
curl -fsSL https://tools.imuxuan.com/agent-leak-scan/agent-leak-scan.py -o agent-leak-scan.py
python3 agent-leak-scan.py --demo
python3 agent-leak-scan.py --html agent-audit.html
```

Run `--demo` first: it uses synthetic data and does not touch real transcripts. For a real audit, run the third command on the machine that holds the agent logs, then review the masked HTML report. The browser workbench at the product page can be used instead when you prefer to drop individual transcript files into a local tab. Before rotating credentials, confirm each masked finding in the original system; a scanner match is a lead, not proof that a key is live.

## Use Cases

1. **Laptop exposure check**: a developer who uses Cursor and Claude Code runs the CLI before a security review to see whether API keys or database URLs appear in local transcripts.
2. **Incident response**: a security team receives a masked HTML or SARIF report from an engineer's machine and can triage findings without collecting raw conversation logs.
3. **Synthetic validation**: a security engineer runs `--demo` to see which transcript paths and finding types the tool detects before relying on it in an audit.
4. **Pre-rollout MCP review**: a team planning to connect internal MCP servers uses the scanner to check existing logs, then considers the paid redaction rules and checklist to reduce future spillover.

## Strengths

- The tool targets a concrete and often overlooked leak surface: credentials embedded in tool outputs and then persisted in agent transcripts, not just secrets typed into prompts.
- Local execution and zero third-party Python dependencies reduce the setup and data-sharing burden; a masked SARIF report fits an existing security workflow.
- The browser workbench and synthetic demo provide two low-risk ways to inspect the scanner before running it on real local logs.
- The pricing is explicit: a free MIT CLI, a $19 self-serve kit, $29-$99 triage and B2B audits from $999, so the free versus paid boundary is easy to understand.

## Limitations / When NOT to Use

- The "100% client-side, zero upload" claim is the vendor's; this entry did not inspect network traffic or audit the script line by line. Verify it yourself in a sandbox before running it on a machine with live credentials.
- The 700x amplification and 768.8x tool-result figures come from the vendor's own analysis of 200 sessions and 1,585 human turns. They may be directionally useful, but they are not an independent measurement and should not be quoted as a benchmark.
- The free tool is a one-shot local scan. It does not prevent new leaks, monitor continuously, rotate keys or enforce policy. The paid kit, triage and audits address those layers, and those prices and deliverables come from the product page.
- Coverage is limited to the named agents and transcript formats. Transcript schemas change when vendors update their clients, and a new agent log location or binary SQLite format may produce false negatives.
- No public GitHub repository was found; the MIT CLI is distributed as a downloadable script and the paid kit is separate. Source review, checksums and update cadence should be confirmed before enterprise use. The project had 8 points on Hacker News on 2026-12-23, which is small launch traction.

## Integration Patterns

- **Developer self-check**: download the CLI, run `--demo`, then run a real scan and keep the HTML report local. Rotate any confirmed live credential in the provider dashboard before deciding how to clean the transcript.
- **Security intake**: have engineers submit the masked SARIF output rather than raw transcripts. Validate the SARIF against your issue tracker and keep the scanner version and checksum with the report.
- **Remediation layer**: pair the free scan with runtime controls that prevent secrets from entering tool output in the first place, such as a credential broker that keeps secrets out of argv and environment dumps, and with an approved redaction process for stored transcripts.
- **Boundary**: this is an audit tool, not an agent gateway or a secrets manager. Compare it with a broader platform such as an agent security scanner or a secrets-scanning pipeline when you need continuous coverage across repositories and fleets.

## Resources

- [Agent Leak Scanner](https://tools.imuxuan.com/agent-leak-scan/)
- [Download the Python CLI](https://tools.imuxuan.com/agent-leak-scan/agent-leak-scan.py)
- [Show HN thread, 2026-12-23](https://news.ycombinator.com/item?id=51016998)
- [Imuxuan tools home](https://tools.imuxuan.com/)

## Buzz & Reception

The scanner launched on Hacker News as "Show HN: 10s offline scanner for secrets leaked into Cursor/Claude Code logs" on 2026-12-23 and had 8 points and one top-level comment when checked on 2026-12-28. The MIT CLI and browser workbench are live, and the product page lists paid kits and services. No independent audit of the client-side claim or benchmark was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
