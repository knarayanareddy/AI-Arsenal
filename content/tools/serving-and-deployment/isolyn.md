---
id: isolyn
name: Isolyn
type: tool
job:
  - deployment
  - security-and-guardrails
description: "Rust execution engine that routes short-lived workloads to Wasmtime or gVisor under deny-by-default policy and resource limits"
url: https://isolyn.dev/
cost_model: open-source
pricing_detail: "Free and open source under Apache-2.0 at version 0.1.1; no paid tier or hosted service is listed."
tags: [self-hosted, security, tool-use, experimental, new-arrival]
maturity: experimental
stack: [rust]
free_tier: true
free_tier_limits: "The Rust library, CLI and local HTTP service are free under Apache-2.0; you operate the host and gVisor sandboxes."
self_hostable: true
open_source: true
source_url: https://github.com/aamirabid-org/isolyn
docs_url: https://isolyn.dev/docs/
github_url: https://github.com/aamirabid-org/isolyn
alternatives:
  - e2b
  - sandbox-runtime
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Clear contract and fail-closed runtime selection, but 0.1.1 is pre-release, lacks independent security review and needs a prepared Linux host for gVisor."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - research
best_when:
  - "You need one execution contract over Wasmtime WASI modules and gVisor Linux processes, with pinned artifacts and deny-by-default policy."
  - "A tool runtime must refuse work when no sandbox can meet its deadline, memory or network requirements instead of falling back to the host."
avoid_when:
  - "You need hostile multi-tenant production isolation today; the project says 0.1.1 is experimental and has not been independently security reviewed."
  - "Your workloads are container images, dynamically linked Linux programs or macOS gVisor jobs; those are outside the supported scope."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=50909334
    date: '2026-12-15'
    description: "Show HN post for Isolyn drew 4 points on 2026-12-15."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README/docs site, Apache-2.0 licence; repo created 2026-12-10, pushed 2026-12-22, 9 stars; 0.1.0 released 2026-12-11, 0.1.1 2026-12-21; HN item 50909334 (4 points, 2026-12-15). No hands-on test."
---

## Overview

Isolyn is an execution engine that presents one Rust library, CLI and loopback HTTP service in front of two sandbox runtimes: Wasmtime for WASI modules and gVisor for static Linux executables. The repository appeared on 2026-12-10 and published version 0.1.0 on 2026-12-11, followed by 0.1.1 on 2026-12-21 to update Wasmtime for three upstream advisories. It calls itself experimental and says 0.1.1 is not intended for hostile multi-tenant production use.

The core idea is a fail-closed execution contract. An operator registers each workload by SHA-256 digest and sets policy and resource ceilings; a request names the workload and states its needs. Isolyn selects a runtime that can meet every requirement or refuses the request with a stable error code. It never falls back to a weaker runtime or to host execution.

## Why It's in the Arsenal

Agent and plugin systems often need to run untrusted snippets, but mixing WebAssembly modules and native Linux binaries usually means integrating two different sandbox APIs. Isolyn is relevant because it unifies those runtimes behind one contract and makes refusal a first-class outcome. Its explicit threat model, pinned artifacts and per-execution cleanup checks are useful patterns for teams designing a tool runner or agent sandbox.

The project is early, so it belongs on the watch list. Its security posture and documentation are stronger than most 0.1 releases, but there is no independent audit or production track record yet.

## Key Features

- One execution contract exposed through a Rust library, `isolyn` CLI and local HTTP service.
- Wasmtime runtime for WASI Preview 1 command modules, in process with a fresh instance per execution.
- gVisor runtime for operator-registered static, non-PIE Linux AMD64 executables, one fresh sandbox per execution.
- Workloads registered by SHA-256 digest; policy denies capabilities by default.
- Deadline, memory, CPU, task, output-size and concurrency limits, with stable refusal codes.
- No fallback to host execution when a runtime cannot satisfy a request.
- Three complete examples: agent tools, a Rust plugin host and a mixed-runtime job worker.
- Release archives with SHA-256 checksums, SBOMs and build provenance attestations.
- crates.io packages for the library and CLI.

## Architecture / How It Works

Isolyn parses a workload request and matches its requirements against the capabilities of its two runtimes. Wasmtime runs WASI modules with no sockets and no preopened directories; each execution gets a fresh instance, with deadline, linear-memory and output limits. Because Wasmtime shares the host process, interruption is cooperative and native host work can overrun a deadline; Isolyn documents this rather than hiding it. gVisor runs static Linux executables in a fresh sandbox generated from an OCI bundle that the caller cannot change. It gets cgroup v2 memory, CPU and task limits with zero swap, a read-only generated root and no host mounts; loopback inside the sandbox is optional.

The engine pins artifacts, applies deny-by-default policy, admits work through a bounded worker pool and releases capacity only after cleanup is confirmed. gVisor requires an operator-prepared Linux AMD64 root worker with a pinned `runsc` build. Isolyn 0.1.1 also fixes a dependency issue: 0.1.0 pinned Wasmtime 48.0.11, which `cargo audit` reports as vulnerable, and the update to 48.0.12 cannot be done by a lockfile change.

## Getting Started

The documented quickstart installs 0.1.1 from crates.io, fetches a sample config and Wasm module, and runs it:

```bash
cargo install isolyn --version 0.1.1 --locked --features cli
mkdir -p isolyn-start && cd isolyn-start
base=https://raw.githubusercontent.com/aamirabid-org/isolyn/v0.1.1/docs/api/examples
curl -fsSLO "$base/isolyn.toml"
curl -fsSLO "$base/echo.wasm"
isolyn check --config isolyn.toml
printf 'hello' | isolyn run --config isolyn.toml --workload echo
```

Building needs Rust 1.95 or later. macOS has no binary; install from crates.io for Wasmtime development, while gVisor is refused there. For production-like gVisor tests, prepare a dedicated Linux AMD64 host according to the gVisor operator guide.

## Use Cases

1. **Agent tool runner**: an agent calls operator-registered tools on untrusted input with deadlines and output limits; a tool that asks for the network is refused by policy.
2. **Plugin host**: a Rust application runs operator-approved WebAssembly plugins on untrusted documents and rejects tampered modules by digest.
3. **Mixed backend jobs**: a queue worker sends WebAssembly and static Linux jobs through one service, choosing a runtime by requirement and requeueing when the pool is full.
4. **Security design reference**: a platform team studies Isolyn's fail-closed contract and threat model before building a proprietary sandbox service.

## Strengths

The documentation is rigorous about scope: it separates what Wasmtime and gVisor guarantee, names the trusted components and publishes a threat model. The fail-closed rule is enforced by design rather than left to callers, and tampered artifacts are rejected before execution. The project ships real integration examples that run in CI, release provenance and SBOMs, and a security maintenance release for its first dependency advisory within ten days of launch.

## Limitations / When NOT to Use

Isolyn 0.1.1 is explicitly experimental and has not been independently security reviewed; it is not suitable for hostile multi-tenant production use. gVisor requires a dedicated, operator-managed Linux AMD64 host with a pinned runsc build, and it runs only static, non-PIE executables, not container images or dynamically linked programs. Wasmtime shares the host process and cannot hard-limit native host memory or preempt non-cooperative native work. The project had 9 GitHub stars on 2026-12-28 and no production deployments were identified. Its API is pre-1.0, so 0.y releases may change the Rust interface. The entry is therefore a watching recommendation for prototypes and research, not a production security guarantee.

## Integration Patterns

Start with `isolyn check --config isolyn.toml` in CI to verify that every configured workload digest and policy parses before a deployment. For agent tools, register only reviewed artifacts, give each tool a per-execution deadline and output cap, and map Isolyn's stable refusal codes to user-visible errors instead of retrying on another runtime. For high-concurrency workers, size the bounded worker pool and handle `queue_full` by requeueing. Keep gVisor on a separate Linux AMD64 worker pool from Wasmtime execution, and pin the runsc version in host images. Treat the local HTTP service as local-only unless an authenticated proxy is placed in front of it.

## Resources

- [Isolyn website](https://isolyn.dev/)
- [Isolyn documentation](https://isolyn.dev/docs/)
- [GitHub repository](https://github.com/aamirabid-org/isolyn)
- [Getting started](https://github.com/aamirabid-org/isolyn/blob/main/docs/guide/getting-started.md)
- [Threat model](https://github.com/aamirabid-org/isolyn/blob/main/docs/security/threat-model.md)
- [v0.1.1 release](https://github.com/aamirabid-org/isolyn/releases/tag/v0.1.1)
- [Show HN discussion](https://news.ycombinator.com/item?id=50909334)

## Buzz & Reception

A Show HN post for Isolyn drew 4 points on 2026-12-15, and a second Show HN post appeared on 2026-12-18. The repository had 9 stars on 2026-12-28 and published 0.1.0 on 2026-12-11 and 0.1.1 on 2026-12-21. No independent review or security audit was identified.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
