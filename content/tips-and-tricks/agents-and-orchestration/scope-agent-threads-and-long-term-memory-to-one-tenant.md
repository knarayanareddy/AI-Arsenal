---
id: "scope-agent-threads-and-long-term-memory-to-one-tenant"
title: "Scope Agent Threads and Long-Term Memory to One Tenant"
category: "security-best-practices"
tags:
  - agents
  - memory
  - security
difficulty: "intermediate"
impact: "high"
time_to_implement: "1–2 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "1–2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-tenant-agents
  - long-term-memory
  - chat-history
gotchas:
  - "Store namespaces are shared across callers by default in LangSmith Agent Server; relying on a thread_id from the request body lets a caller guess another tenant's thread"
  - "Vector indexes and embedding caches can leak across namespaces even when the primary key-value store is scoped correctly"
  - "Model instructions cannot enforce tenancy; a prompt injection that asks for another tenant's memory must still hit an authorization check in the store layer"
source_url: https://docs.langchain.com/langsmith/store-auth
related_tips:
  - require-human-approval-for-irreversible-actions
  - allowlist-tools-per-agent-role
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: LangChain store-auth docs (https://docs.langchain.com/langsmith/store-auth) note shared default namespaces and auth-handler namespace rewriting; LangGraph store docs cover (user_id, memories). Independent: OWASP ASI06 (https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning) requires isolation between users and domains. No run."
---

## What & Why

Agent memory is usually a key-value or vector store shared by all users of an application. If every caller uses a namespace such as `("memories",)` or a client-supplied `user_id`, one tenant can read or overwrite another tenant's facts, preferences, and conversation summaries. LangChain's Agent Server documents that store namespaces are shared by default and that an authorization handler must rewrite them to include the authenticated identity. Thread checkpoints need the same treatment.

## Before / After

**Before:**

```python
# user_id comes from the request body; namespace is global
namespace = ("memories",)
config = {"configurable": {"thread_id": body["thread_id"]}}
await store.aput(namespace, "prefs", {"text": body["memory"]})
```

**After:**

```python
# identity comes from verified auth context, never from the request body
identity = auth_context.tenant_id, auth_context.user_id
namespace = (*identity, "memories")
thread_id = f"{auth_context.tenant_id}:{auth_context.user_id}:{body['thread_id']}"
await store.aput(namespace, "prefs", {"text": body["memory"]})
```

## Implementation

Authenticate the caller first, then derive tenant and user IDs from the verified session token or gateway header. Rewrite every memory namespace and thread key in one storage adapter, not in each tool. Require that adapter for reads, writes, searches, and deletes, and cap result sizes. Apply the same prefix to embedding collections or metadata filters so semantic search cannot cross tenants. Log the authenticated tenant with each operation and fail closed if identity is missing.

## Gotchas

- A thread ID supplied by the client can be forged unless the store layer prefixes it with the authenticated tenant.
- Caches keyed only by query text can return another tenant's cached answer.
- Vector search with metadata filters is only as strong as the index; confirm filters are applied server-side.
- Admin or support tooling can bypass the adapter if it uses raw store credentials.

## When NOT to Apply

- A single-user local agent that never stores another person's data does not need tenant namespacing, though a per-session namespace remains useful.
- A deliberately shared team workspace with explicit ACLs is a different model; do not force per-user isolation where shared memory is the product.
- Short-lived, stateless chats with no persistence have no memory namespaces to scope.

## Verification

Request tenant B's memory with tenant A's token and confirm a 403 or empty result. Try a spoofed `user_id` and `thread_id` in the request body and assert the stored namespace still uses the authenticated identity. Inspect index metadata and search results for cross-tenant IDs. Add an automated test that creates memories for two tenants, runs semantic search for each, and asserts zero overlap.
