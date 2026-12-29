---
id: t3os
name: t3os
version_tracked: "v0.0.8"
artifact_type: platform
category: agents
subcategory: autonomous
description: "Headless Ubuntu-based operating system image tuned for dedicated coding-agent PCs, with Claude Code, Codex and T3 Code preinstalled"
github_url: "https://github.com/pingdotgg/t3os"
license: MIT
primary_language: Python
org_or_maintainer: "pingdotgg"
tags: [agents, code-gen, self-hosted, local, experimental]
maturity: alpha
cost_model: open-source
github_stars: 1762
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://t3os.dev"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, community-driven, experimental]
ecosystem_role:
  - "Opinionated headless Ubuntu image that turns a spare x86 PC into a persistent, SSH-managed sandbox for coding agents"
best_for:
  - "You have a spare x86 PC to dedicate to coding agents and want SSH, preinstalled CLIs and agent-friendly permissions without manual setup."
  - "You run parallel coding-agent threads and need an always-on machine that agents can reboot and administer themselves."
avoid_if:
  - "You need a general-purpose desktop or a supported OS with rollback and backups; t3os erases the disk and offers neither."
  - "You run ARM hardware, need disk encryption or isolated untrusted tenants, or cannot accept an alpha release with known Wi-Fi and GPU gaps."
alternatives: [t3-code, openclaw]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-21; 1,762 stars; pushed 2026-12-27; MIT; Python; v0.0.8 released 2026-12-27. README checked alpha limits and 2026-12-26 test notes. No installer or VM run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

t3os is an opinionated operating-system image for a spare PC whose only user is a fleet of coding agents. It is not a new Linux distribution: it installs Ubuntu 26.04 Server with Claude Code, Codex and T3 Code, removes interactive desktop assumptions, and applies settings that reduce permission prompts and let agents install tools and keep working across reboots. A setup playbook lets a coding agent build the USB installer on the user's main computer, erase the target disk and connect the new box to a network.

## Why it's in the Arsenal

Coding agents often run inside an existing laptop environment where sandbox rules, macOS-only command syntax, sleep settings and competing interactive sessions cause friction. t3os takes the opposite approach: give agents a disposable, dedicated x86 machine with passwordless `sudo`, a persistent network identity and a clean Ubuntu base. It is relevant to teams building agent sandboxes and to individuals who want an always-on execution box without designing a custom VM image. The project reached 1,762 stars after its 2026-12-21 creation and shipped 0.0.8 on 2026-12-27.

## Architecture

The repository is a setup and configuration layer over Ubuntu 26.04 Server rather than a forked kernel or distribution. `setup/PLAYBOOK.md` drives an agent through inspecting the host, selecting the target disk, building an installer, writing the image and joining the machine to the network. On first boot the image installs current copies of Claude Code, Codex and T3 Code, enables SSH with key-only access, sets the machine to stay awake and restart after a crash, and configures a firewall that trusts the local network while requiring the user's SSH key for new external connections. Tailscale is optional for remote reach. Updates are user-approved and preserve the disk layout; the base system remains ordinary Ubuntu with `apt`, systemd and standard Linux tooling, which keeps the operational model legible to agents.

## Ecosystem Position

t3os is infrastructure around coding agents, not an agent itself. It sits below [T3 Code](./t3-code.md), Claude Code and Codex: those tools supply the planning and editing loop, while t3os supplies a dedicated Ubuntu host with the permissions and lifecycle they expect. Compared with running agents in containers or a general-purpose VM, t3os trades flexibility and safety isolation for a persistent, full-control machine that agents can administer directly. It overlaps with [OpenClaw](./openclaw.md) only in the sense that both target always-on agent workloads; OpenClaw is an agent platform, while t3os is the operating environment underneath it.

## Getting Started

The intended path is to run a coding agent such as T3 Code, Claude Code or Codex on a separate computer and give it this prompt:

```text
Set up t3os for me. Run this command, then follow ~/t3os/setup/PLAYBOOK.md:
curl -fsSL -o ~/t3os.tar.gz https://github.com/pingdotgg/t3os/releases/latest/download/t3os.tar.gz && mkdir ~/t3os && tar xzf ~/t3os.tar.gz -C ~ && rm ~/t3os.tar.gz
```

Requirements are a spare 64-bit Intel or AMD PC with at least 8 GB RAM and 128 GB disk, an 8 GB USB drive, and a Mac or Linux machine with about 10 GB free to build the stick. The README warns that setup erases the target disk and the USB drive; read `setup/PLAYBOOK.md` before running it.

## Key Use Cases

1. **Dedicated coding-agent box**: turn an unused mini PC into a headless machine where multiple long-running threads can work without contending with a developer's desktop.
2. **Agent-maintained build runner**: let a coding agent install compilers, run test suites and restart its own machine while the user reaches it over SSH or Tailscale.
3. **Repeatable homelab setup**: rebuild the same Ubuntu Agent environment from the same playbook when a test machine is corrupted or replaced.
4. **Try a high-autonomy workflow safely on spare hardware**: evaluate long-running self-administering agents on a machine that contains no personal files or credentials.

## Strengths

- Starts from ordinary Ubuntu 26.04 Server, so agents can use familiar package management and Linux tools.
- Configures passwordless `sudo`, persistent uptime and crash restart specifically for headless agent workloads.
- Keeps the setup path in a versioned playbook that a coding agent can read and execute, rather than an opaque image builder.
- Uses SSH key authentication and an external-connection firewall instead of opening a broad remote shell.
- Documents tested hardware and known failure modes, including Wi-Fi, NVIDIA and bwrap issues, that buyers will hit.

## Limitations

The README is unusually direct about the costs: t3os erases the disk, offers no backup or rollback, leaves the disk unencrypted and trusts other machines on the local network to reach services an agent starts. It targets a single spare x86 machine, does not support ARM, and has no tested path for laptops or older PCs. Several Wi-Fi cards, NVIDIA GPUs and bwrap browser launches need manual workarounds, and first boot downloads current tool versions, so setup can fail on network or package changes. The project is alpha 0.0.8 with no security isolation between multiple tenants, and the README notes that most of the lower section was generated by the author's models, so claims should be checked against the playbook before production use. I did not build the USB installer or boot a PC.

## Relation to the Arsenal

t3os is the host layer for the coding-agent tools already in the catalog, especially [T3 Code](./t3-code.md), and a concrete alternative to generic container sandboxes when an agent needs a full machine instead of a process. Compare it with [OpenClaw](./openclaw.md) only as a deployment choice: OpenClaw provides agent channels and a runtime, while t3os provides the OS on which an agent runtime can live. Teams with untrusted workloads should pair the project with a hypervisor or separate VLAN rather than treating passwordless `sudo` on a physical PC as a security boundary.

## Resources

- [GitHub repository](https://github.com/pingdotgg/t3os)
- [t3os website](https://t3os.dev)
- [Setup playbook](https://github.com/pingdotgg/t3os/blob/main/setup/PLAYBOOK.md)
- [Security notes](https://github.com/pingdotgg/t3os/blob/main/docs/security.md)
- [Releases](https://github.com/pingdotgg/t3os/releases)
