---
id: scuro
name: Scuro
type: tool
job:
  - deployment
  - security-and-guardrails
description: "Security-focused Linux microVM engine with policy routing, encrypted vaults, post-quantum channels and MCP access for agents"
url: https://scuro.io/
cost_model: open-source
pricing_detail: "Free and open source under Apache-2.0; no paid tier is listed, and users supply a supported Linux host."
tags: [self-hosted, security, local, mcp, tool-use, experimental, new-arrival]
maturity: alpha
stack: [go]
free_tier: true
free_tier_limits: "Full core engine, CLI and dashboard are free under Apache-2.0; hardware and operations are your responsibility."
self_hostable: true
open_source: true
source_url: https://github.com/frizzoot/Scuro
docs_url: https://github.com/frizzoot/Scuro/tree/main/docs
github_url: https://github.com/frizzoot/Scuro
alternatives:
  - e2b
  - sandbox-runtime
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Rich security design and quick alpha releases, but v0.1.0-alpha.2 is CPU-only, x86-64 Linux and not yet proven in production."
status: active
phase: serving-and-deployment
audience:
  - prototype
best_when:
  - "You need isolated Linux VMs on your own x86-64 host with per-VM policy, encrypted storage and a policy router for outbound access."
  - "An agent needs scoped VM access through MCP or `scuro exec` while credentials stay on the host and network rules are enforced per VM."
avoid_when:
  - "You run on macOS, Windows, ARM64 or a host without KVM, systemd, cgroup v2 and nftables; the first alpha does not support that setup."
  - "You need a managed sandbox API with an SLA or GPU support for AMD and Intel GPUs; Scuro is self-hosted alpha software with NVIDIA-only passthrough."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51057430
    date: '2026-12-26'
    description: "Show HN post for Scuro drew 10 points and 4 comments on 2026-12-26."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README/docs and Apache-2.0 licence; repo created 2026-12-26, pushed 2026-12-28, 22 stars; alpha.1 released 2026-12-26, alpha.2 2026-12-27; HN item 51057430 (10 points, 4 comments, 2026-12-26). No hands-on test."
---

## Overview

Scuro is a Linux microVM engine that bundles VM management, a policy router, encrypted storage, a secret manager and a command-line dashboard in one system. It appeared publicly on 2026-12-26 with a Show HN post and published v0.1.0-alpha.1 the same day and alpha.2 on 2026-12-27. Each VM carries a policy describing its resources, network access and required protections.

The project targets a concrete gap in agent infrastructure: a coding agent or automation job needs a disposable Linux environment with stricter boundaries than a container, but operating QEMU, networking, secrets and disk encryption separately is tedious. Scuro puts those controls behind one CLI and also exposes a read-only-by-default MCP server so an agent can inspect and start VMs under saved policies.

## Why It's in the Arsenal

The catalogue has container and API sandbox services such as E2B and sandbox-runtime, but few self-hosted engines that focus on policy-routed microVMs with encrypted vaults and post-quantum channels. Scuro is a useful new option for teams that want strong local isolation on their own hardware, especially when an agent must run untrusted code without access to the host or the public internet.

Its first alpha is deliberately narrow: CPU-only Debian VMs on x86-64 Linux. That makes it a watch-list entry rather than a production default, but the design details are specific enough to evaluate now.

## Key Features

- KVM-backed QEMU VMs, each in a sandboxed QEMU process without a virtual network card or shared folders.
- Policy router that checks guest connection requests against a VM's policy.
- Encrypted scratch storage for one run and persistent encrypted vaults across boots.
- Secret manager that can supply a credential to an allowlisted HTTPS destination.
- Hybrid X25519/ML-KEM-768 key exchange and ML-DSA-65 authentication on authenticated channels.
- Signed guest images, kernels, volumes and release checksums using Ed25519 plus ML-DSA-65.
- Image and kernel manager; `scuro import-oci` builds a VM image from a supported container archive.
- NVIDIA GPU broker for passthrough and memory wiping on supported configurations.
- Terminal dashboard, JSON output, `scuro exec`, a portable skill and an MCP server with read-only access by default.
- Experimental peer tunnel for VMs on paired hosts over SSH.

## Architecture / How It Works

A root helper verifies a VM's policy and signed boot files before starting it. KVM isolates each VM; the QEMU sandbox limits what the QEMU process can access on the host; the guest agent talks to Scuro's policy router, which enforces network rules for outbound connections. For inter-VM traffic, a per-project router checks that the requested connection is listed in the project's policy before allowing it. The policy router also protects authenticated Scuro channels with hybrid post-quantum key exchange and signatures.

Secrets and storage are separated from the guest: credentials live on the host and are released only to a specified HTTPS destination, while vault keys can be bound to boot measurements. Scuro relies on a trusted host and trusted image publishers; the host root user can read guest memory, keys and data. That trust model is stated plainly in the docs, and it is the main boundary to review before putting sensitive workloads inside.

## Getting Started

Scuro's first alpha targets x86-64 Linux hosts with KVM, systemd, cgroup v2 and nftables; Ubuntu 26.04 is the reference host. The source quickstart is:

```bash
git clone https://github.com/frizzoot/Scuro.git
cd Scuro
sh packaging/install.sh
scuro create -connect Debian
```

The first boot installs Debian into the VM's encrypted vault, which takes several minutes. When you disconnect, the VM keeps running; `scuro stop Debian` clears the scratch disk while keeping the vault, and `scuro start Debian` restores the saved workspace. Run `scuro dashboard` to create VMs interactively or inspect running policies. Signed release packages are also available from the project's releases page.

## Use Cases

1. **Agent code sandbox**: an agent runs a generated build or test inside a disposable Debian VM with no shared folders and policy-limited network egress.
2. **Persistent project workspace**: a developer creates a Debian VM once, installs tools and keeps files in its encrypted vault across sessions.
3. **Credential-scoped automation**: a VM requests a credential for a specific HTTPS API through the policy router, so the secret never enters the guest filesystem.
4. **Scoped agent inspection**: an AI agent with the MCP server enabled can list VMs and read policies, while start and connect actions require explicit saved permissions.

## Strengths

The security model is well specified for an alpha project. It combines hardware virtualization with a host-side policy router, signed boot artifacts, post-quantum channels and encrypted storage, and the docs explain which protections apply to which functions. The CLI covers the full lifecycle in a few commands, and the MCP server defaults to read-only, which is a sensible default for agent access. Shipping a desktop app, terminal dashboard and source installer at alpha.0 shows a broad surface from the start.

## Limitations / When NOT to Use

Scuro is at v0.1.0-alpha.2, released on 2026-12-27, so interfaces and packaging may change. The first public alpha supports only CPU-only Debian VMs on x86-64 Linux hosts with KVM, systemd, cgroup v2 and nftables; Windows WSL2 is experimental, and macOS and ARM hosts are not supported. GPU passthrough requires a Linux host with an IOMMU and an NVIDIA Turing or newer GPU, and AMD and Intel GPUs are unsupported. The host root user is trusted and can read guest memory and keys, and peer tunneling is experimental. External HTTPS, OpenSSH and TPM attestation do not all use the post-quantum protections. The repository had 22 stars on 2026-12-28 and no independent security audit was identified; treating it as production-hardened would be premature. This review checked the docs only.

## Integration Patterns

Use `scuro exec` in scripts and CI jobs that need a bounded environment, and create one VM template policy per task class. For agents, connect the MCP server with read-only access first, then grant specific start or connect capabilities only for approved VMs. Store long-lived secrets in Scuro's secret manager and allow them only for named HTTPS destinations, rather than copying them into the guest. For multi-VM projects, define project connections explicitly so the policy router can reject anything not listed. Keep host packages patched and back up vaults separately from project configuration.

## Resources

- [Scuro website](https://scuro.io/)
- [GitHub repository](https://github.com/frizzoot/Scuro)
- [Documentation directory](https://github.com/frizzoot/Scuro/tree/main/docs)
- [Getting started](https://github.com/frizzoot/Scuro/blob/main/docs/getting-started.md)
- [Security model](https://github.com/frizzoot/Scuro/blob/main/docs/security.md)
- [v0.1.0-alpha.2 release](https://github.com/frizzoot/Scuro/releases/tag/v0.1.0-alpha.2)

## Buzz & Reception

A Show HN post for Scuro drew 10 points and 4 comments on 2026-12-26. The project published alpha.1 on 2026-12-26 and alpha.2 on 2026-12-27, and had 22 GitHub stars by 2026-12-28. No independent review or benchmark was identified.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
