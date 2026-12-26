---
id: "use-short-lived-audience-bound-credentials-for-each-tool-server"
title: "Use Short-Lived, Audience-Bound Credentials for Each Tool Server"
category: "security-best-practices"
tags:
  - agents
  - security
  - mcp
  - tool-use
difficulty: "advanced"
impact: "high"
time_to_implement: "1 day"
phase: agents-and-orchestration
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - mcp-servers
  - agent-credentials
  - tool-authorization
gotchas:
  - "Passing an MCP access token through to an upstream API is explicitly forbidden by the MCP authorization spec; the downstream service can mistake it for a token issued for itself"
  - "A server that accepts any validly signed token without checking that the audience is its own resource enables cross-server token replay"
  - "Caching one token across users or runs breaks the per-run scope and extends the blast radius of a leak; store tokens in the runtime, never in the model context"
source_url: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
related_tips:
  - deny-secret-paths-and-dangerous-actions-in-agent-permissions
  - separate-planner-and-executor-permissions
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: MCP authorization spec (resource parameter, audience validation, short-lived tokens, no token passthrough). Independent: OWASP MCP Security Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html confirms the controls. No hands-on test."
---

## What & Why

A tool-using agent may call several MCP servers with different privileges. A long-lived personal access token or a user token passed across servers lets any compromised server replay it against another service. The MCP authorization spec requires clients to send a `resource` parameter naming the intended server, servers to validate that tokens were issued for them as the audience, and servers never to pass through tokens that were not issued for them. Short-lived tokens reduce the impact of theft.

## Before / After

**Before:**

```python
# one broad PAT shared by every tool server
tools = mcp_client(token=os.environ["GITHUB_PAT"])
# server forwards the same token to a downstream API
```

**After:**

```python
async def token_for(server_url: str, run: RunContext) -> str:
    # runtime holds the user's subject token and exchanges it for this server
    response = await auth_server.token(
        subject_token=run.user_token,
        resource=server_url,                    # RFC 8707 resource indicator
        scope="repo:read",                     # least privilege for this run
    )
    token = response["access_token"]
    claims = verify_jwt(token, audience=server_url)
    assert claims["aud"] == server_url and claims["exp"] > time.time()
    return token
```

The tool server validates `aud`, `exp`, and issuer on every request and calls its own downstream API with its own credential.

## Implementation

Register each MCP server with a distinct audience/resource identifier. At run start or first tool call, exchange a verified user or service identity for an access token scoped to that server and the minimum actions needed. Keep tokens in the tool runtime or secret manager, inject them into the server connection, and redact them from prompts, traces, and logs. Reject tokens whose audience differs from the server's canonical URL. When a tool needs to call another API, mint a new token for that API or use a service credential; do not forward the MCP token.

## Gotchas

- Multiple internal servers sharing an audience identifier like `api` cannot distinguish tokens; give each server a unique resource ID.
- A token valid for server A can still be accepted by a misconfigured server B that skips audience validation.
- Refresh tokens for public clients must rotate; a stolen refresh token otherwise extends access.
- Server-side caching by token without tenant keying can mix permissions.

## When NOT to Apply

- A local stdio MCP server running under the user's own account with no remote auth or multi-tenant access does not need OAuth token exchange.
- A fixed service-to-service credential in a single-tenant internal deployment may be acceptable if scoped, rotated, and never exposed to the model.
- Read-only public endpoints that require no credential have nothing to bind.

## Verification

Present a token minted for server A to server B and expect HTTP 401. Decode the token and record `aud`, `scope`, `exp`, and issuer. Wait for expiry and confirm access fails until refresh. Search prompts, tool arguments, and logs for the raw token and expect zero matches. Audit network traces for token passthrough to downstream APIs and confirm each service gets a separately issued token.
