---
id: droidpod
name: DroidPod
version_tracked: "v1.2.0"
artifact_type: tool
category: agents
subcategory: autonomous
description: "Android app that turns a spare phone into a remote MCP server so agents can read screens, notifications and browser tabs"
github_url: "https://github.com/HyunSeob/droidpod"
license: MIT
primary_language: Java
org_or_maintainer: "HyunSeob"
tags: [agents, mcp, tool-use, local, security]
maturity: beta
cost_model: open-source
github_stars: 1090
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://hyunseob.github.io/droidpod/"
demo_url: "https://hyunseob.github.io/droidpod/install.html"
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "On-device Android MCP server that exposes phone UI, notifications and a managed browser through OAuth-protected remote MCP"
best_for:
  - "You want an agent to operate a spare Android phone without USB debugging or a PC running an attachment server."
  - "You need remote MCP access over Tailscale or a public funnel with OAuth pairing and per-app protection."
avoid_if:
  - "You plan to use your primary phone with sensitive accounts; paired clients gain broad access and the app guard cannot inspect websites."
  - "You need to unlock the phone with PIN, pattern or password, or depend on identical wake and screenshot behavior across custom ROMs."
alternatives: [mobileagent, mobilerun, cua]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-10; 1,090 stars; pushed 2026-12-28; MIT; Java; v1.2.0 released 2026-12-28. README documents APK, Tailscale, OAuth and limits. No device install."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

DroidPod is an Android application that embeds a remote Model Context Protocol server on a spare phone. Once paired over OAuth, an agent can read notifications, use notification buttons, inspect the screen as text or capture screenshots, launch apps, and run checked TypeScript through a script tool or a managed browser. It needs neither USB debugging nor a computer to stay on, only a compatible MCP client and a network path such as Tailscale or a public funnel.

## Why it's in the Arsenal

Phone automation usually depends on a desktop bridge, ADB or a cloud device farm. DroidPod moves the server onto the device itself and exposes a standard remote MCP endpoint with OAuth, so any compatible agent can work with a spare phone without bespoke connectors. It also makes the security tradeoff explicit through per-app protection, consent pages, persistent pause and an owner handoff flow. The repository was created on 2026-12-10, reached 1,090 stars by 2026-12-28 and shipped v1.2.0 the same day.

## Architecture

DroidPod packages an HTTPS server inside the Android app. That embedded server terminates TLS on the phone, talks to Android accessibility, notification and browser services over an encrypted local connection, and exposes MCP tools over Streamable HTTP with OAuth. Network reach is provided through Tailscale MagicDNS and HTTPS certificates: Tailnet Only keeps the endpoint inside the tailnet, while Public Funnel exposes a cloud connector to the internet. The app starts with an empty protected-app list; pairing happens through a six-digit code entered on a consent page at the same HTTPS host as the MCP URL. A managed browser supports off-screen web tasks on Android 10+ and checked TypeScript via the `run` tool. For manual steps, Take Control hands the phone or managed browser to a trusted browser tab and returns control after inactivity; a notification webhook can also forward alerts to an external endpoint.

## Ecosystem Position

DroidPod competes with mobile-agent projects such as [Mobile-Agent](./mobileagent.md), [MobileRun](./mobilerun.md) and [Cua](./cua.md), but its boundary is narrower: it does not bundle a planning model, it exposes the phone as an MCP server for an external agent. That makes it closer to a tool server than to an end-to-end mobile agent framework. Compared with ADB-based automation, it removes the desktop tether at the cost of requiring Tailscale or a public funnel, OAuth-capable MCP clients and a spare device that can tolerate broad access.

## Getting Started

The setup path is app-first rather than a shell command:

```text
1. On the spare Android 9+ phone, open https://hyunseob.github.io/droidpod/install.html
   and install the ~200 MB APK.
2. Grant notifications, Accessibility and notification access; exempt DroidPod from
   battery optimization and allow restricted settings on Android 13+ if prompted.
3. Sign in to Tailscale, enable MagicDNS and HTTPS certificates, then choose
   Tailnet Only or enable Public Funnel for a cloud connector.
4. Select protected apps on Home, add the phone's MCP URL to your MCP client as a
   remote connector, and enter the six-digit code only on DroidPod's consent page.
5. Ask the agent to call status, then try: "Open Calculator and calculate 123 x 456."
```

The README warns never to paste the pairing code into chat. The official install page and troubleshooting guide cover custom ROMs and connection diagnostics.

## Key Use Cases

1. **Notification triage on a spare phone**: have an agent summarise missed notifications, use inline reply buttons and forward selected alerts through a webhook.
2. **Remote app testing**: let a QA agent launch apps, inspect accessibility text and run scripted multi-step checks on a real Android device without a USB connection.
3. **Off-screen browser tasks**: use the managed browser to check orders or forms while the phone screen is off, handing control to a person for sign-in or verification codes.
4. **Human-in-the-loop mobile automation**: let an agent handle routine steps, then transfer the phone to a browser tab for payments, captchas or other manual actions.

## Strengths

- Runs the MCP server on the phone, so no desktop bridge or USB debugging session has to stay alive.
- Supports both private tailnet access and a public cloud connector with OAuth binding and a consent page.
- Exposes notification actions, accessibility text, screenshots, app launching and a managed browser through one MCP surface.
- Provides Take Control and persistent Pause controls for manual handoff and emergency stopping.
- The optional skill documents checked TypeScript patterns and recovery after interruptions.

## Limitations

DroidPod is designed for a spare phone. A paired client can send messages, press notification buttons and start updates, and the security notes warn that every paired token, including a previously read-only token, gains full access to the phone and signed-in browser sites after an upgrade. The app guard cannot identify websites inside a browser, Public Funnel exposes the endpoint to the internet, and the app cannot enter a PIN, pattern or password. Wake and screenshot behavior varies by device and Android build, and battery optimization can interrupt long sessions. Take Control adds a person to the loop, so it is not suitable for unattended high-risk actions. I verified the repository, README and release metadata without installing the APK or pairing a client.

## Relation to the Arsenal

DroidPod complements [Mobile-Agent](./mobileagent.md), [MobileRun](./mobilerun.md) and [Cua](./cua.md) by providing the device-side MCP surface those types of agents need, rather than another planner. It also relates to remote MCP and gateway entries because it implements remote MCP with OAuth directly on an endpoint that is often treated as a peripheral. Teams comparing mobile automation should test DroidPod with the same threat model they apply to a browser agent: screen text can mislead an agent, and a signed-in phone can reach more than the visible app.

## Resources

- [GitHub repository](https://github.com/HyunSeob/droidpod)
- [Install and connect guide](https://hyunseob.github.io/droidpod/install.html)
- [Documentation](https://hyunseob.github.io/droidpod/)
- [MCP tools reference](https://github.com/HyunSeob/droidpod/blob/main/docs/tools.md)
- [Security and privacy](https://github.com/HyunSeob/droidpod/blob/main/docs/security.md)
- [Releases](https://github.com/HyunSeob/droidpod/releases)
