import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * The MCP server is hand-rolled (newline-delimited JSON-RPC 2.0 over stdio,
 * zero dependencies). These tests speak the protocol to a spawned server so
 * the transport, the manifest-driven tool list, and the tool implementations
 * are all exercised end to end.
 */
function startServer() {
  const child = spawn(process.execPath, [path.join(repoRoot, 'mcp', 'server.mjs')], {
    stdio: ['pipe', 'pipe', 'pipe'],
    cwd: repoRoot,
  });
  let nextId = 1;
  const pending = new Map();
  let buffer = '';
  let stderr = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 1);
      if (!line.trim()) continue;
      const msg = JSON.parse(line);
      const resolver = pending.get(msg.id);
      if (resolver) {
        pending.delete(msg.id);
        resolver(msg);
      }
    }
  });
  child.stderr.setEncoding('utf8');
  child.stderr.on('data', (d) => {
    stderr += d;
  });

  const request = (method, params) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, resolve);
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
      setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id);
          reject(new Error(`Timeout waiting for ${method}`));
        }
      }, 20_000);
    });

  return { child, request, getStderr: () => stderr };
}

test('MCP server: initialize, tools/list, and tool calls over stdio', async (t) => {
  const { child, request, getStderr } = startServer();
  t.after(() => child.kill());

  const init = await request('initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'test', version: '0.0.0' },
  });
  assert.equal(init.result.serverInfo.name, 'ai-arsenal');
  assert.ok(init.result.capabilities.tools);

  // Notifications must not break the stream.
  child.stdin.write(
    `${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`
  );

  const list = await request('tools/list', {});
  const names = list.result.tools.map((t) => t.name).sort();
  assert.deepEqual(names, [
    'compare_entries',
    'get_entry_dossier',
    'list_architectures',
    'search_arsenal',
  ]);
  assert.match(getStderr(), /ready \(4 tools/);

  const search = await request('tools/call', {
    name: 'search_arsenal',
    arguments: { query: 'vllm' },
  });
  const searchPayload = JSON.parse(search.result.content[0].text);
  assert.ok(searchPayload.results.length > 0, 'search should find vllm entries');
  assert.ok(
    searchPayload.results.some((r) => r.id === 'vllm-tool'),
    'the renamed vllm-tool twin should be in the results'
  );

  const dossier = await request('tools/call', {
    name: 'get_entry_dossier',
    arguments: { id: 'vllm-tool' },
  });
  const dossierPayload = JSON.parse(dossier.result.content[0].text);
  assert.equal(dossierPayload.collection, 'tools');
  assert.equal(dossierPayload.entry.name, 'vLLM');
  assert.match(dossierPayload.url, /\/tools\/vllm-tool\/$/);
  assert.ok(dossierPayload.entry.body_text, 'dossier keeps the entry body');

  const missing = await request('tools/call', {
    name: 'get_entry_dossier',
    arguments: { id: 'does-not-exist-xyz' },
  });
  assert.equal(missing.result.isError, true);

  const arch = await request('tools/call', { name: 'list_architectures', arguments: {} });
  const archPayload = JSON.parse(arch.result.content[0].text);
  const expectedArchitectures = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'data', 'stats.json'), 'utf8')
  ).entries.architectures;
  assert.equal(archPayload.count, expectedArchitectures);

  const cmp = await request('tools/call', {
    name: 'compare_entries',
    arguments: { id_a: 'vllm-tool', id_b: 'sglang' },
  });
  const cmpPayload = JSON.parse(cmp.result.content[0].text);
  assert.equal(cmpPayload.a.id, 'vllm-tool');
  assert.equal(cmpPayload.b.id, 'sglang');

  const unknown = await request('tools/call', { name: 'nope', arguments: {} });
  assert.equal(unknown.result.isError, true);

  const badMethod = await request('resources/list', {});
  assert.equal(badMethod.error.code, -32601);
});

test('MCP server: responds to garbage without crashing', async (t) => {
  const { child, request } = startServer();
  t.after(() => child.kill());

  child.stdin.write('this is not json\n');
  const init = await request('initialize', { protocolVersion: '2025-03-26' });
  assert.equal(init.result.serverInfo.name, 'ai-arsenal');
});
