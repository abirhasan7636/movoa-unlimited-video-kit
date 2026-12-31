# Movoa Unlimited Video Kit (Agent Skill + CLI + OpenAPI 3.1 & MCP Toolkit)

Unlimited AI video generator with sound: on paid plans the tenth take of a shot costs what the first did, and your first clip is free to make right now.

This open-source MIT repository bundles three developer utilities for [Movoa](https://movoa.ai/):

1. **Agent Skill (`skills/movoa-unlimited-video/SKILL.md`)** — Installable in Claude Code, Codex, Cursor, Gemini CLI, and GitHub Copilot for structured multi-shot prompts, native synced audio direction, and Streamable HTTP MCP calls.
2. **Zero-dependency Node.js CLI (`bin/movoa-kit.mjs`)** — Inspects the live hosted MCP endpoint (`https://movoa.ai/api/mcp`) and OpenAPI 3.1.0 specification (`https://movoa.ai/api/v1/openapi.json`), and submits or polls video tasks with a `MOVOA_API_KEY`.
3. **API Request Collections (`collections/movoa-openapi.hurl`)** — Ready-to-run Hurl requests for automated integration checks and CI pipelines.

## Install the Agent Skill

```bash
npx skills add abirhasan7636/movoa-unlimited-video-kit
```

Or copy `skills/movoa-unlimited-video/SKILL.md` directly into `.claude/skills/movoa-unlimited-video/` or your agent's skills directory.

## Connect Hosted Streamable HTTP MCP

Add the remote MCP server in Claude Code, Cursor, Codex, or ChatGPT (full guide at https://movoa.ai/mcp):

```json
{
  "mcpServers": {
    "movoa": {
      "url": "https://movoa.ai/api/mcp"
    }
  }
}
```

## CLI Usage

No external npm dependencies required (Node.js 20+):

```bash
# Inspect live hosted Streamable HTTP MCP tools (no API key required)
node bin/movoa-kit.mjs inspect-mcp

# Fetch and summarize the live OpenAPI 3.1.0 specification
node bin/movoa-kit.mjs inspect-openapi

# Submit a video generation task (requires MOVOA_API_KEY from a paid plan)
MOVOA_API_KEY="sk-..." node bin/movoa-kit.mjs submit-video \
  --model minimax-h3 \
  --prompt "Wide 16:9 shot of a rainy Tokyo alley at dusk, footsteps on wet pavement, warm neon reflections"

# Poll task status by ID
MOVOA_API_KEY="sk-..." node bin/movoa-kit.mjs poll-task --id "<task-id>"
```

## Run Verification Tests

```bash
npm test
```

The test suite validates `SKILL.md` frontmatter compliance, CLI help output, live `initialize` + `tools/list` JSON-RPC calls against `https://movoa.ai/api/mcp`, and live schema inspection against `https://movoa.ai/api/v1/openapi.json`.

## Official Movoa Links & Documentation

- [Movoa](https://movoa.ai/) — Unlimited AI video generator with sound
- Plans & unlimited relaxed-queue tiers: https://movoa.ai/pricing
- 2027 unlimited AI video generators guide: https://movoa.ai/blog/free-unlimited-ai-video-generators-2027
- 2027 affordable unlimited AI video comparison: https://movoa.ai/blog/cheapest-unlimited-ai-video-generators-2027
- Commercial video workflows: [AI commercial generator](https://movoa.ai/video/ai-commercial-generator)
- Short-film multi-shot studio: https://movoa.ai/video/ai-short-film-generator
- Historical reconstruction video studio: https://movoa.ai/video/ai-history-video-generator
- MiniMax H3 studio: https://movoa.ai/video/minimax-h3
- Seedance 2.6 4K studio: https://movoa.ai/video/seedance-2-6
- Remote MCP setup guide: https://movoa.ai/mcp
- Hosted MCP endpoint: https://movoa.ai/api/mcp
- OpenAPI 3.1.0 specification: https://movoa.ai/api/v1/openapi.json
- Crawler index: https://movoa.ai/llms.txt

## License

MIT — see [LICENSE](LICENSE).
