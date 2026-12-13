#!/usr/bin/env node
/**
 * AI Arsenal MCP server — Model Context Protocol over stdio.
 *
 * Zero dependencies: newline-delimited JSON-RPC 2.0 on stdin/stdout
 * (stdout carries protocol messages only; diagnostics go to stderr).
 *
 * The four tool definitions are read from web/public/mcp.json — the same
 * manifest the site publishes — so the advertised tools and the implemented
 * tools can never drift apart.
 *
 * Usage (e.g. in an MCP client's server config):
 *   node /path/to/AI-Arsenal/mcp/server.mjs
 *
 * Environment:
 *   AI_ARSENAL_DATA_DIR       override the data/ directory (default: <repo>/data)
 *   AI_ARSENAL_MCP_MANIFEST   override the manifest path (default: web/public/mcp.json)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const DATA_DIR = process.env.AI_ARSENAL_DATA_DIR || path.join(repoRoot, 'data');
const MANIFEST_PATH =
  process.env.AI_ARSENAL_MCP_MANIFEST || path.join(repoRoot, 'web', 'public', 'mcp.json');
const SITE_URL = 'https://knarayanareddy.github.io/AI-Arsenal';
const SERVER_INFO = { name: 'ai-arsenal', version: '1.0.0' };

const COLLECTIONS = [
  'projects',
  'tools',
  'papers',
  'architectures',
  'tips',
  'guides',
  'benchmarks',
  'people',
  'community',
  'observability',
  'trending',
  'digests',
  'build-examples',
];

// --------------------------------------------------------------------------
// Data access (lazy, cached)
// --------------------------------------------------------------------------
const collectionCache = new Map();

function loadCollection(collection) {
  if (collectionCache.has(collection)) return collectionCache.get(collection);
  if (!COLLECTIONS.includes(collection)) {
    throw new Error(`Unknown collection "${collection}"`);
  }
  const file = path.join(DATA_DIR, `${collection}.json`);
  const json = JSON.parse(fs.readFileSync(file, 'utf8'));
  const items = Array.isArray(json) ? json : json.items || [];
  collectionCache.set(collection, items);
  return items;
}

function allItems() {
  return COLLECTIONS.flatMap((c) => loadCollection(c));
}

function findEntry(id) {
  for (const collection of COLLECTIONS) {
    const entry = loadCollection(collection).find((e) => e.id === id);
    if (entry) return { collection, entry };
  }
  return null;
}

const entryUrl = (collection, id) =>
  `${SITE_URL}/${collection}/${encodeURIComponent(id)}/`;

// --------------------------------------------------------------------------
// Tool implementations (match web/public/mcp.json exactly)
// --------------------------------------------------------------------------

function searchArsenal({ query, vertical, phase }) {
  const q = String(query).toLowerCase().trim();
  if (!q) throw new Error('search_arsenal requires a non-empty "query"');
  const pool = vertical ? loadCollection(vertical) : allItems();
  const scored = [];
  for (const entry of pool) {
    if (phase && entry.phase !== phase) continue;
    const name = String(entry.name || entry.title || '').toLowerCase();
    const id = String(entry.id || '').toLowerCase();
    const tags = (entry.tags || []).join(' ').toLowerCase();
    const desc = String(entry.description || entry.summary || entry.tldr || '').toLowerCase();
    let score = 0;
    if (id === q || name === q) score = 100;
    else if (name.includes(q) || id.includes(q)) score = 80;
    else if (tags.includes(q)) score = 60;
    else if (desc.includes(q)) score = 40;
    else if (String(entry.phase || '').toLowerCase().includes(q)) score = 30;
    if (score > 0) scored.push({ score, entry });
  }
  scored.sort(
    (a, b) => b.score - a.score || (b.entry.github_stars || 0) - (a.entry.github_stars || 0)
  );
  const results = scored.slice(0, 10).map(({ entry }) => {
    const found = findEntry(entry.id);
    return {
      id: entry.id,
      name: entry.name || entry.title,
      type: entry.entry_type,
      description: entry.description || entry.summary || entry.tldr,
      phase: entry.phase,
      category: entry.category,
      github_stars: entry.github_stars,
      status: entry.status || entry.maturity,
      url: found ? entryUrl(found.collection, entry.id) : null,
    };
  });
  return { query, total_matches: scored.length, results };
}

function getEntryDossier({ id }) {
  if (!id) throw new Error('get_entry_dossier requires an "id"');
  const found = findEntry(String(id));
  if (!found) return null;
  const { body_html: _html, ...entry } = found.entry; // body_html is derived from body_text
  return {
    collection: found.collection,
    url: entryUrl(found.collection, found.entry.id),
    entry,
  };
}

function listArchitectures({ category } = {}) {
  const items = loadCollection('architectures').filter((a) => {
    if (!category) return true;
    const want = String(category).toLowerCase();
    return (
      String(a.category || '').toLowerCase() === want ||
      String(a.decision_type || '').toLowerCase() === want
    );
  });
  return {
    count: items.length,
    architectures: items.map((a) => ({
      id: a.id,
      title: a.title,
      category: a.category,
      decision_type: a.decision_type,
      decision_summary: a.decision_summary,
      approaches: (a.approaches || []).map((p) => p.name || p),
      url: entryUrl('architectures', a.id),
    })),
  };
}

function compareEntries({ id_a, id_b }) {
  if (!id_a || !id_b) throw new Error('compare_entries requires "id_a" and "id_b"');
  const a = findEntry(String(id_a));
  const b = findEntry(String(id_b));
  if (!a || !b) {
    const missing = [!a ? id_a : null, !b ? id_b : null].filter(Boolean).join(', ');
    return { error: `No entry found for: ${missing}` };
  }
  const pick = (hit) => {
    const e = hit.entry;
    return {
      id: e.id,
      name: e.name || e.title,
      type: e.entry_type,
      collection: hit.collection,
      url: entryUrl(hit.collection, e.id),
      description: e.description || e.summary,
      status: e.status || e.maturity,
      license: e.license,
      primary_language: e.primary_language,
      github_stars: e.github_stars,
      last_commit: e.last_commit,
      cost_model: e.cost_model,
      phase: e.phase,
      category: e.category,
      tags: e.tags,
      best_for: e.best_for,
      avoid_if: e.avoid_if,
      alternatives: e.alternatives,
      docs_url: e.docs_url,
    };
  };
  return { a: pick(a), b: pick(b) };
}

function callTool(name, args) {
  let data;
  switch (name) {
    case 'search_arsenal':
      data = searchArsenal(args || {});
      break;
    case 'get_entry_dossier': {
      data = getEntryDossier(args || {});
      if (!data) {
        return {
          content: [{ type: 'text', text: `No entry found with id "${args?.id}"` }],
          isError: true,
        };
      }
      break;
    }
    case 'list_architectures':
      data = listArchitectures(args || {});
      break;
    case 'compare_entries': {
      data = compareEntries(args || {});
      if (data.error) {
        return { content: [{ type: 'text', text: data.error }], isError: true };
      }
      break;
    }
    default:
      return {
        content: [{ type: 'text', text: `Unknown tool: ${name}` }],
        isError: true,
      };
  }
  return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
}

// --------------------------------------------------------------------------
// JSON-RPC 2.0 over stdio (newline-delimited)
// --------------------------------------------------------------------------
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const toolDefs = Array.isArray(manifest.tools) ? manifest.tools : [];

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function reply(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function replyError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function handleMessage(line) {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    replyError(null, -32700, 'Parse error');
    return;
  }
  const { id, method, params } = request;
  // Notifications (no id): initialized, cancelled, … — nothing to answer.
  if (id === undefined || id === null) return;

  try {
    switch (method) {
      case 'initialize':
        reply(id, {
          protocolVersion: params?.protocolVersion || '2025-03-26',
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        });
        break;
      case 'tools/list':
        reply(id, { tools: toolDefs });
        break;
      case 'tools/call':
        reply(id, callTool(params?.name, params?.arguments || {}));
        break;
      case 'ping':
        reply(id, {});
        break;
      default:
        replyError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    if (method === 'tools/call') {
      reply(id, {
        content: [{ type: 'text', text: String(err?.message || err) }],
        isError: true,
      });
    } else {
      replyError(id, -32603, String(err?.message || err));
    }
  }
}

let buffer = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  buffer += chunk;
  let newline;
  while ((newline = buffer.indexOf('\n')) >= 0) {
    const line = buffer.slice(0, newline).trim();
    buffer = buffer.slice(newline + 1);
    if (line) handleMessage(line);
  }
});
process.stdin.on('end', () => process.exit(0));
process.stdin.on('error', () => process.exit(1));

process.stderr.write(
  `${SERVER_INFO.name} v${SERVER_INFO.version} ready (${toolDefs.length} tools, data: ${DATA_DIR})\n`
);
