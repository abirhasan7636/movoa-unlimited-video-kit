import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { inspectMcp, inspectOpenApi } from '../bin/movoa-kit.mjs';

test('SKILL.md contains valid Agent Skills frontmatter', () => {
  const md = readFileSync(new URL('../skills/movoa-unlimited-video/SKILL.md', import.meta.url), 'utf8');
  assert.ok(md.startsWith('---\n'), 'frontmatter starts with ---');
  assert.ok(md.includes('name: movoa-unlimited-video'), 'frontmatter declares name');
  assert.ok(md.includes('description:'), 'frontmatter declares description');
  assert.ok(md.includes('license: MIT'), 'frontmatter declares MIT license');
});

test('CLI prints usage help cleanly', () => {
  const out = execFileSync('node', [new URL('../bin/movoa-kit.mjs', import.meta.url).pathname, '--help'], { encoding: 'utf8' });
  assert.ok(out.includes('inspect-mcp'));
  assert.ok(out.includes('inspect-openapi'));
});

test('Live Movoa OpenAPI 3.1.0 endpoint returns valid schema', async () => {
  const info = await inspectOpenApi();
  assert.ok(String(info.openapi || '').startsWith('3.'), 'expected OpenAPI 3.x');
  assert.ok(info.paths.length > 0, 'expected non-empty OpenAPI paths');
});

test('Live Movoa Hosted Streamable HTTP MCP endpoint responds to initialize + tools/list', async () => {
  const res = await inspectMcp();
  assert.ok(res.serverInfo && res.serverInfo.name, 'expected MCP serverInfo.name');
  assert.ok(Array.isArray(res.tools) && res.tools.length > 0, 'expected discovered MCP tools');
});
