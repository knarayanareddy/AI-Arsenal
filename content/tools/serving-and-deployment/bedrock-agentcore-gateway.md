---
id: "bedrock-agentcore-gateway"
name: "Amazon Bedrock AgentCore Gateway"
type: "tool"
job: ["deployment","production-serving","security-and-guardrails"]
description: "AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents"
url: "https://aws.amazon.com/bedrock/agentcore/"
cost_model: "usage-based"
pricing_detail: "Managed AWS service billed pay-as-you-go under Amazon Bedrock AgentCore pricing; no flat public rate."
tags: ["cloud","mcp","routing","agents"]
maturity: "production"
stack: ["polyglot"]
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html"
github_url: null
alternatives: ["mcp-context-forge","ai-gateway","portkey","truefoundry-mcp-gateway"]
integrates_with: ["aws-bedrock","openai-agents-python"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Reasonable for AWS teams that want a managed agent gateway; strong AWS coupling and IAM setup make it less suitable for portable stacks."
status: "active"
phase: "serving-and-deployment"
audience: ["production"]
best_when: ["You run agents on AWS and need to expose existing Lambda functions, OpenAPI services or remote MCP servers as governed tools.","Your organization already governs access through AWS identity and policy controls and wants a managed gateway rather than self-hosted proxies."]
avoid_when: ["You need a portable or self-hosted gateway that runs outside AWS, because AgentCore Gateway is an AWS-managed service.","You only need to call a single MCP server from a local agent, where AWS setup and IAM policy work add unnecessary overhead."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against AWS AgentCore Gateway developer guide and independent DevelopersIO test (https://dev.classmethod.jp/en/articles/agentcore-gateway-as-mcp-gateway-with-user-permissions, 2026-12-14). Single managed endpoint; API/Lambda to MCP tools; passthrough targets including A2A; inference routing; per-user OAuth conditions. No AWS deployment test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Amazon Bedrock AgentCore Gateway is a managed entry point for agentic traffic on AWS. It converts existing APIs, Lambda functions and services into MCP-compatible tools, provides passthrough targets for other agents and HTTP services including A2A, and routes model inference requests. It is part of the broader AgentCore platform for running agents.

## Why It's in the Arsenal

Many enterprises already have their business logic behind AWS APIs and Lambda functions. AgentCore Gateway lets agents reach that logic as tools without writing a separate MCP server for every service, while keeping traffic inside AWS governance.

## Key Features

- Managed MCP-compatible gateway for tools, agents and model inference.
- Converts OpenAPI, Lambda and existing services into callable agent tools.
- Passthrough targets for A2A and HTTP services.
- Central endpoint with AWS identity and policy-based access controls.
- Integrated with Amazon Bedrock AgentCore runtime and related agent services.

## Architecture / How It Works

A gateway resource defines targets: tool schemas backed by Lambda or APIs, passthrough endpoints for agents, and model routes. When an agent calls the gateway, AWS authenticates the request, applies authorization policy, maps the call to the target and returns the result. Because the service is managed, AWS handles scaling and endpoint availability, while the customer defines target schemas, IAM permissions and network boundaries.

## Getting Started

Create an AgentCore Gateway in an AWS account, add a target such as a Lambda function or OpenAPI specification, and attach the required gateway role and permissions. Register the gateway endpoint with your MCP-capable agent runtime, then test tool discovery and invocation with least-privilege IAM. Follow the AgentCore developer guide for region and quota details.

## Use Cases

- Exposing internal Lambda business functions as MCP tools for an AWS-hosted support agent.
- Fronting multiple REST services with one governed endpoint and consistent authentication.
- Routing agent-to-agent traffic and model requests through a single managed boundary.

## Strengths

- Avoids hand-writing and hosting an MCP server for APIs that already exist in AWS.
- Managed availability and scaling fit teams that do not want another gateway fleet to operate.
- Combines MCP tools, A2A passthrough and inference routing at one endpoint.
- Uses AWS identity and policy mechanisms that many enterprises already audit.

## Limitations / When NOT to Use

The gateway is AWS-specific and managed, so it cannot run on-premises or in another cloud and its behavior follows AWS quotas and release cadence. Teams must design IAM roles, target schemas and network access correctly; a mis-scoped gateway role can expose more than intended. Pricing is usage-based and depends on the wider AgentCore service, so cost forecasting takes care. It is not a general-purpose API gateway or model router for workloads outside the AWS agent stack.

## Integration Patterns

- Register Lambda or OpenAPI targets and give each agent role a gateway policy that allows only the required tools.
- Put existing HTTP agents behind passthrough targets so one endpoint serves both MCP and A2A traffic.
- Log gateway invocations to CloudWatch and correlate them with agent traces for incident review.
- Use separate gateways per environment or business domain to keep permissions and quotas isolated.

## Resources

- [AgentCore Gateway developer guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)
- [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/)
- [Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)

## Buzz & Reception


DevelopersIO tested AgentCore Gateway as an enterprise MCP gateway on 2026-12-14, checking aggregation, per-user OAuth, access control and rate limiting. AWS's developer guide remains the official source; no AWS deployment test was run for this entry.

