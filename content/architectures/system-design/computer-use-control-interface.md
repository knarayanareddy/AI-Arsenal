---
id: "computer-use-control-interface"
title: "Computer-Use Agents: API and CLI Tools vs GUI Control vs External KVM vs Full-Duplex Policy"
category: "system-design"
decision_type: "spectrum"
decision_summary: "Choose how an agent controls software: instrumented APIs and CLI tools, screenshot-and-input GUI control, external KVM control for locked-down machines, or a full-duplex multimodal policy for live interruption."
approaches:
  - name: "API and CLI Tools First"
    description: "Expose the target application through documented APIs, CLIs, or a state-oriented interface. The agent calls structured tools instead of reading pixels; deterministic code can handle repeated steps before the model is consulted."
    when_to_use:
      - "You control the application or can install a supported tool surface."
      - "The task is repeated often enough to justify integration or compilation into deterministic code."
    when_not_to_use:
      - "The target runs on an offline or vendor-locked machine where software cannot be installed."
      - "The only available interface is a closed GUI with no API or accessible automation surface."
    tradeoffs:
      cost: "Low per run: no screen parsing and fewer model calls; integration cost is paid upfront."
      latency: "Low: The Harness reports a median reflex response of 0.001 seconds versus 2.25 seconds for a median model reply."
      accuracy: "Higher when APIs are stable; wrong tool schemas or missing endpoints still cause failures."
      complexity: "Medium upfront: each app needs an adapter, auth path, and test suite."
      reliability: "Bounded by API stability and credentials; deterministic code is easier to regression-test than GUI pixels."
  - name: "Screenshot and Input GUI Control"
    description: "The agent observes screenshots and emits mouse and keyboard events as a turn-based controller. It works on existing software without integration, but every step pays vision and action latency and is sensitive to layout changes."
    when_to_use:
      - "The application has no usable API and the task is exploratory or one-off."
      - "A human-like GUI workflow is acceptable and failures are easy to undo."
    when_not_to_use:
      - "The GUI action can change external state, spend money, or operate physical equipment."
      - "Tasks repeat at high volume and need predictable latency."
    tradeoffs:
      cost: "High per run: vision tokens and multiple model calls per action."
      latency: "High for turn-based control; every click waits for a new observation and decision."
      accuracy: "Sensitive to layout, resolution, scrolling, and ambiguous widgets."
      complexity: "Low integration cost; high operational variance across app versions."
      reliability: "Lower than a typed API; pixel grounding errors are hard to catch before an action lands."
  - name: "External KVM Control for Locked-Down Machines"
    description: "Control an offline or unmodifiable computer entirely from outside through an IP-KVM device: HDMI video in and USB keyboard and mouse out. No agent software runs on the target machine."
    when_to_use:
      - "The target PC must stay offline or cannot accept new software, such as lab instruments."
      - "You need a non-invasive pilot and can accept early limitations for complex tasks."
    when_not_to_use:
      - "High-level, multi-step tasks are required today; the KVM study reports these as open."
      - "Real-time physical operation makes latency or unsafe actions unacceptable."
    tradeoffs:
      cost: "Hardware plus run cost; the KVM study flags run cost and does not quantify it in the abstract."
      latency: "Video capture and input injection add control-loop delay; real-time operation remains open."
      accuracy: "A bare model solved over 90% of 459 basic tasks in three lab apps; high-level tasks remain open."
      reliability: "Isolation is strong because the target stays offline; judge reliability from recorded screens and actions still needs validation."
      complexity: "Medium: hardware setup, screen/action capture, and an LLM judge for evaluation."
  - name: "Full-Duplex Multimodal Policy"
    description: "Train one real-time multimodal model to listen, speak, call tools, and control a desktop on a single timeline. DuplexOne handles interruptions and overlap instead of treating each turn as an isolated request."
    when_to_use:
      - "Users interrupt, redirect, or speak while the agent is acting, and preserving state under interruption matters."
      - "You can train or adopt a specialised full-duplex policy and evaluate it on real-time benchmarks."
    when_not_to_use:
      - "The task is batch or asynchronous and does not benefit from live speech and interruption handling."
      - "You need an off-the-shelf policy with transparent per-action debugging."
    tradeoffs:
      cost: "High training and inference cost; a 9.5B policy must run in the real-time loop."
      latency: "DuplexOne reports 2.3-3.9x lower completion latency than 12B-19B cascade and foreground-background baselines in its setting."
      accuracy: "Reports 96.7% retention of success under interruptions on DuplexCUA-Ubuntu; benchmark details matter."
      flexibility: "Lower: behaviour is trained into the policy, so new tools or apps require adaptation."
      complexity: "High: multi-phase SFT and online RL on live desktops, plus an 834-episode evaluation."
key_factors:
  - "Whether you can instrument the target application with APIs or CLIs."
  - "Offline, legacy, or locked-down constraints that prevent installing software."
  - "Whether users interrupt or redirect the agent in real time."
  - "Blast radius and reversibility of GUI actions, especially on physical or financial systems."
  - "Task repetition: repeated tasks can be compiled into deterministic code, while one-off tasks need a general controller."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent must operate a software application or device"] --> API{"Can you add or use an API or CLI?"}
      API -->|"Yes"| Repeat{"Will the task repeat often enough to compile or automate?"}
      Repeat -->|"Yes"| Compile["Compile deterministic code or a frozen specialist"]
      Repeat -->|"No"| Tools["Call typed API or CLI tools with a bounded model loop"]
      API -->|"No, GUI only"| Locked{"Is the machine offline or unable to accept software?"}
      Locked -->|"Yes"| KVM["External IP-KVM control with a strict action shield"]
      Locked -->|"No"| Live{"Must the agent handle live speech and user interruptions?"}
      Live -->|"Yes"| Duplex["Full-duplex multimodal policy"]
      Live -->|"No"| GUI["Turn-based screenshot and input control"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "single-agent-vs-multi-agent"
  - "choose-agent-framework"
  - "sandboxed-computer-use-stack"
common_mistakes:
  - "Choosing GUI control for a task that has a stable API, paying vision and click latency for no capability gain."
  - "Installing an agent runtime on a controlled or offline instrument PC instead of using an external KVM boundary."
  - "Testing only single-turn clicks and then assuming multi-step or interrupted work will hold; the KVM study says high-level tasks remain open."
  - "Using turn-based GUI agents in a live conversation where a user interrupts or redirects mid-action."
  - "Keeping a code-capable agent in the runtime loop for a repeated task; SCTC reports about 70x faster runtime after compiling a specialist."
tags: [agents, tool-use, multimodal, planning]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

"Computer use" covers several interfaces with different costs. The Harness puts deterministic code first, learned skills second, and the language model last; State-Centric Task Compilation compiles repeated tasks into frozen specialists; DuplexOne trains one 9.5B full-duplex policy for live speech, tool calls, and desktop control; and a KVM study controls offline lab instruments from outside without installing anything. All four were posted on arXiv between 2026-12-23 and 2026-12-24. The right interface depends on what you can change, how often the task runs, and whether a human is interacting in real time.

## The Decision

Default to the most structured interface that can do the job. If an API or CLI exists, use it and compile repeated tasks into deterministic code or a frozen specialist. If only a GUI exists, choose turn-based screen control for low-risk, one-off work and external KVM control when the target must remain isolated. If the user speaks, interrupts, and redirects while the agent acts, a full-duplex policy is the relevant architecture, but it carries training and operational complexity that batch agents do not.

## Decision Framework

Start with control of the target: can you add an integration or run a helper process on the machine? A yes usually makes API/CLI tools the cheaper and more reliable base. A no forces GUI or external control. Next check repetition: repeated tasks justify compilation, which moves the coding agent out of the runtime loop and creates a state interface. Then check isolation: an offline lab instrument or vendor-locked PC should be treated as an untrusted environment controlled through an external boundary. Finally check interaction: turn-based control can be adequate for an async task, while live interruption calls for full-duplex training or a careful cascade with state recovery.

Read the evidence with its scope. The KVM study's >90% success covers 459 basic single-operation tasks generated from manuals for three applications; the authors call high-level tasks, cost, and safety open. DuplexOne's 96.7% retention comes from its new 834-episode DuplexCUA-Ubuntu benchmark, not a universal guarantee. SCTC's roughly 70x speedup is per Craftax episode relative to a direct agent.

## Approach Deep-Dives

**API and CLI tools first.** Structured tools give deterministic schemas, clear failures, and easier tests. The Harness formalizes a three-layer stack: model-written programs that perceive and check, learned action models as bounded skills, and the language model only when needed, with a fixed shield around commands. On RoboDojo it reports 72.12 Score, and on OSWorld 59.4% success, 13.0 points over the GUI policy alone in its setup. The lesson is to place deterministic code and guards before model calls, not to wrap every action in a reasoning step.

**Screenshot and input GUI control.** GUI control is the fallback when no API exists. It is flexible but fragile: layout changes, scrolling, and ambiguous controls make every step a perception problem. Use it for exploratory or reversible workflows and log screenshots and actions before each step. Avoid it for high-frequency or high-severity actions when an API or compiled specialist is possible.

**External KVM control.** The KVM paper shows a clean isolation boundary: the instrument PC stays offline, while the agent sees HDMI output and injects USB events. A bare model solved 94.2-96.8% of the 459 basic tasks for Claude Opus 5.5 and 64.6-84.9% for GLM-5.3-Flash, with no skills or instrument-specific tools. That is an encouraging lower bound for basic documented operations, not evidence for open-ended lab work. Pair KVM with an action shield, recorded evidence, and human review for any physical or irreversible step.

**Full-duplex multimodal policy.** DuplexOne combines reasoning-augmented agentic SFT, full-duplex SFT, and closed-loop online RL on live Ubuntu desktops. On Full-Duplex-Bench v3 spoken tool calling, its RL model reaches 55% Pass@1 and 94.8% Tool F1, and the paper reports 2.3-3.9x lower completion latency than cascade and foreground-background baselines on its desktop benchmark. Choose this only when the interaction is genuinely live; otherwise a turn-based agent with a robust state store is cheaper to debug.

## Common Mistakes

- **Ignoring the API.** GUI automation is compelling in demos, but a structured tool call avoids vision latency and pixel-grounding errors.
- **Running an agent inside a controlled machine.** The KVM setup exists because offline instruments cannot accept new software; keeping the control boundary external is the point.
- **Treating basic task success as high-level capability.** The KVM study reports strong single-operation accuracy while explicitly leaving high-level tasks open.
- **Assuming turn-based agents survive interruptions.** DuplexOne's motivation is that turn-based GUI agents struggle when users pause or redirect mid-action.
- **Compiling everything.** State-Centric Task Compilation pays off when a task family repeats; one-off tasks should stay on the general controller.

## When This Guidance Might Be Outdated

This page is marked evolving because computer-use policies and KVM control are early. The KVM study is explicitly a first look, DuplexOne's benchmark is new, and SCTC's efficiency gains depend on task family and compile cost. If vision-language-action models improve multi-step reliability and drop in cost, turn-based GUI control may become viable for a wider set of tasks. Conversely, stronger instrument APIs or computer-use safety standards could make structured integration the expected default.

## Related Decisions

- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md) decides whether multiple controllers are worth the coordination cost.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) affects whether code, skills, and model calls can be layered in one harness.
- [Sandboxed Computer-Use Agent Stack vs API-Only Agent Stack](../reference-stacks/sandboxed-computer-use-stack.md) lays out the full stack for isolated GUI agents.

## Resources

- [DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy](https://arxiv.org/abs/2612.40869) — arXiv:2612.40869, posted 2026-12-24; live full-duplex desktop control.
- [How Can Existing Lab Instruments Become Self-Driving? A First Look at KVM-Based Computer-Use Agents](https://arxiv.org/abs/2612.40874) — arXiv:2612.40874, posted 2026-12-24; IP-KVM control and 459 basic tasks.
- [Coding Agents as Task Compilers: From Specifications to State-Centric Visual Control Specialists](https://arxiv.org/abs/2612.40577) — arXiv:2612.40577, posted 2026-12-24; compiled specialists.
- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) — arXiv:2612.39739, posted 2026-12-23; code, skills, LLM ordering and command shield.
- [Single Agent vs Multi-Agent](./single-agent-vs-multi-agent.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
