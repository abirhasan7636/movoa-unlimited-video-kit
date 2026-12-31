#!/usr/bin/env node
/**
 * movoa-kit — Zero-dependency CLI for Movoa Hosted Streamable HTTP MCP & OpenAPI 3.1.0.
 * License: MIT
 */

const MCP_URL = process.env.MOVOA_MCP_URL || 'https://movoa.ai/api/mcp';
const OPENAPI_URL = process.env.MOVOA_OPENAPI_URL || 'https://movoa.ai/api/v1/openapi.json';
const API_BASE = process.env.MOVOA_API_BASE || 'https://movoa.ai';

function getArg(args, name, fallback = '') {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : fallback;
}

function parseSseOrJson(raw) {
  const trimmed = String(raw || '').trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return JSON.parse(trimmed);
  }
  const lines = trimmed.split('\n');
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].trim();
    if (line.startsWith('data:')) {
      const payload = line.slice(5).trim();
      if (payload.startsWith('{')) return JSON.parse(payload);
    }
  }
  throw new Error('Unexpected MCP response payload: ' + trimmed.slice(0, 160));
}

export async function mcpRpc(method, params = {}, id = 1) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (process.env.MOVOA_API_KEY) {
    headers.Authorization = `Bearer ${process.env.MOVOA_API_KEY}`;
  }
  const resp = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  const text = await resp.text();
  if (!resp.ok) {
    throw new Error(`MCP HTTP ${resp.status}: ${text.slice(0, 200)}`);
  }
  return parseSseOrJson(text);
}

export async function inspectMcp() {
  const init = await mcpRpc('initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'movoa-unlimited-video-kit', version: '1.0.0' },
  }, 1);
  const tools = await mcpRpc('tools/list', {}, 2);
  return {
    endpoint: MCP_URL,
    serverInfo: init?.result?.serverInfo || null,
    protocolVersion: init?.result?.protocolVersion || null,
    tools: (tools?.result?.tools || []).map((t) => ({ name: t.name, description: t.description || '' })),
  };
}

export async function inspectOpenApi() {
  const resp = await fetch(OPENAPI_URL, { headers: { Accept: 'application/json' } });
  if (!resp.ok) throw new Error(`OpenAPI HTTP ${resp.status}`);
  const spec = await resp.json();
  return {
    url: OPENAPI_URL,
    openapi: spec.openapi || null,
    title: spec.info?.title || null,
    version: spec.info?.version || null,
    paths: Object.keys(spec.paths || {}),
  };
}

async function submitVideo(args) {
  const apiKey = process.env.MOVOA_API_KEY;
  if (!apiKey) throw new Error('MOVOA_API_KEY environment variable is required to submit video jobs.');
  const prompt = getArg(args, 'prompt');
  const model = getArg(args, 'model', 'minimax-h3');
  const aspectRatio = getArg(args, 'aspect-ratio', '16:9');
  if (!prompt) throw new Error('Missing required --prompt "<scene description>" argument.');
  const resp = await fetch(`${API_BASE}/api/v1/videos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, prompt, aspect_ratio: aspectRatio }),
  });
  const text = await resp.text();
  if (!resp.ok) throw new Error(`Submit HTTP ${resp.status}: ${text.slice(0, 240)}`);
  return JSON.parse(text);
}

async function pollTask(args) {
  const apiKey = process.env.MOVOA_API_KEY;
  if (!apiKey) throw new Error('MOVOA_API_KEY environment variable is required to poll video jobs.');
  const id = getArg(args, 'id');
  if (!id) throw new Error('Missing required --id "<task-id>" argument.');
  const resp = await fetch(`${API_BASE}/api/v1/videos/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const text = await resp.text();
  if (!resp.ok) throw new Error(`Poll HTTP ${resp.status}: ${text.slice(0, 240)}`);
  return JSON.parse(text);
}

function printHelp() {
  console.log([
    'movoa-kit — Movoa Unlimited AI Video CLI & MCP Verifier',
    '',
    'Commands:',
    '  inspect-mcp                       Call initialize + tools/list on https://movoa.ai/api/mcp',
    '  inspect-openapi                   Fetch and summarize https://movoa.ai/api/v1/openapi.json',
    '  submit-video --prompt "..."       Submit a video job via OpenAPI v1 (requires MOVOA_API_KEY)',
    '  poll-task --id "<task-id>"        Check status of a submitted job (requires MOVOA_API_KEY)',
    '  --help                            Show this help text',
  ].join('\n'));
}

const isMain = process.argv[1] && process.argv[1].endsWith('movoa-kit.mjs');
if (isMain) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === '--help' || cmd === '-h') {
    printHelp();
  } else if (cmd === 'inspect-mcp') {
    console.log(JSON.stringify(await inspectMcp(), null, 2));
  } else if (cmd === 'inspect-openapi') {
    console.log(JSON.stringify(await inspectOpenApi(), null, 2));
  } else if (cmd === 'submit-video') {
    console.log(JSON.stringify(await submitVideo(rest), null, 2));
  } else if (cmd === 'poll-task') {
    console.log(JSON.stringify(await pollTask(rest), null, 2));
  } else {
    console.error(`Unknown command: ${cmd}`);
    printHelp();
    process.exit(2);
  }
}
