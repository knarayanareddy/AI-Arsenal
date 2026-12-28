---
id: vibe-trading
name: Vibe-Trading
version_tracked: null
artifact_type: platform
category: agents
subcategory: autonomous
description: Personal trading-agent platform with market and quant research, backtesting, options tools, broker connections, and shadow accounts
github_url: https://github.com/HKUDS/Vibe-Trading
license: MIT
primary_language: Python
org_or_maintainer: HKUDS
tags:
  - agents
  - reasoning
  - planning
  - tool-use
  - data
maturity: beta
cost_model: open-source
github_stars: 44572
github_stars_last_30d: 867
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - reasoning
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - research-origin
  - community-driven
ecosystem_role:
  - Finance-focused agent platform that combines market research, quant workflows, backtesting, and optional broker accounts
best_for:
  - You want to prototype an LLM trading or market-research agent with a skill catalog, backtesting, and portfolio analysis in one stack
  - You need a shadow-account mode to evaluate research and strategy suggestions without wiring live brokerage execution
  - You are researching agent workflows for financial analysis and want an open Python codebase with documented skills and data-source fallbacks
avoid_if:
  - You intend to trade real money without independent risk controls, human approval, and regulatory review; an LLM agent is not an investment adviser
  - You need deterministic, audited execution for a regulated fund; this is a fast-moving research platform, not a compliance-certified order-management system
  - You cannot supply trustworthy market data and broker credentials, or you expect the agent's research to be free of hallucination
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: HKUDS/Vibe-Trading README and vibetrading.wiki; MIT, research/backtesting, paper accounts, opt-in broker orders and MCP tools confirmed (43.7k stars, push 2026-12-24). Independent: ReviewRamble review (https://www.reviewramble.com/github-repos/vibe-trading) confirms capabilities and beta limits. No trading test; funds not held."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Vibe-Trading is a personal trading-agent platform from HKUDS. The README describes one-command setup of trading skills for an agent, with market research, quant research, backtesting, an options lab, portfolio drawdown analysis, data-source fallbacks, shadow accounts, teams and recurring research, and broker connections. It is a Python project with a technical report and a focus on giving an agent a broad trading toolbox rather than a single prompt.

## Why it's in the Arsenal

- It is a concrete example of a vertical-domain agent platform with skills, research workflows, data fallbacks, and portfolio tooling.
- Shadow accounts and backtesting give teams a way to study agent decisions before enabling live execution.
- It is backed by an active research group and includes a technical report, which makes the design inspectable beyond marketing claims.

## Architecture

The platform is a Python package with a skill catalog that maps user intents to market research, quant analysis, backtesting, options, and portfolio workflows. A data layer with fallback sources feeds those skills; a research workflow runs drawdown and strategy analysis; a shadow-account path records agent decisions without necessarily sending orders to a broker. Broker support and account features sit at the outer boundary and require credentials and explicit configuration. The README documents teams and recurring research, so scheduled analysis can reuse the same skill layer.

## Ecosystem Position

Vibe-Trading overlaps general agent platforms and finance-specific copilots, but it is open source and centers on a Python skill toolbox plus backtesting rather than a hosted chat product. Compared with a standard coding or research agent, its market data, broker, and portfolio surfaces are domain-specific; compared with a traditional quant library, its LLM-driven research and planning layer is the differentiator. It is complementary to evaluation and risk tooling, not a replacement for a broker's order controls or a compliance system.

## Getting Started

Install the Python package with `pip install vibe-trading-ai`, configure model providers and market data sources, and start with the shadow-account or backtest workflow rather than live broker access. The README links a quick example, technical report, and feature docs; verify skill behavior on historical data before enabling any account with trading permissions.

## Key Use Cases

1. **Strategy research prototype**: ask the agent to research a market hypothesis, run a backtest, and inspect drawdown periods.
2. **Shadow-account evaluation**: record suggested trades and compare them with outcomes before allowing live execution.
3. **Recurring research workflow**: schedule a team or recurring task that revisits a watchlist and summarizes new evidence.

## Strengths

- Broad, documented finance skill catalog with research, quant, options, and portfolio features.
- Shadow-account and backtesting modes support safer evaluation before live trading.
- Open MIT codebase with a technical report and active upstream community.

## Limitations

- This is financial software: an agent can hallucinate news, misuse data, or produce a plausible backtest with look-ahead bias, and live trading can lose real money.
- Broker connections add credential, execution, and regulatory risk; the project is young and fast-moving, so confirm which broker features are implemented and tested.
- README results and feature claims are self-reported; the Arsenal did not run trading or backtesting, so treat this entry as a starting point for supervised research, not a recommendation to trade.

## Relation to the Arsenal

Vibe-Trading belongs in the agent-systems phase as a domain-specific agent platform. Read it alongside evaluation, observability, and security entries rather than as a standalone trading recommendation. It is a useful reference for how a skill catalog, data fallbacks, and shadow evaluation can be combined in an agent application.

## Resources

- [GitHub repository](https://github.com/HKUDS/Vibe-Trading)
- [Vibe-Trading releases](https://github.com/HKUDS/Vibe-Trading/releases)
- [Technical report and docs](https://github.com/HKUDS/Vibe-Trading#readme)
