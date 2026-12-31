---
name: movoa-unlimited-video
description: Direct multi-shot AI videos with native synced audio using Movoa hosted Streamable HTTP MCP and OpenAPI 3.1.0 endpoints.
license: MIT
---

# Movoa Unlimited Video Skill

Unlimited AI video generator with sound: on paid plans the tenth take of a shot costs what the first did, and your first clip is free to make right now.

Use this skill when a user wants to plan, prompt, generate, or automate multi-shot AI videos with native synced audio through [Movoa](https://movoa.ai/) (`https://movoa.ai/api/mcp` or `https://movoa.ai/api/v1/openapi.json`).

## When to Use

- Structuring 16:9 or 9:16 video prompts with explicit camera movement, lighting, dialogue, and ambient sound cues.
- Selecting between Movoa's available video models (MiniMax H3, Seedance 2.6, Seedance 2.6 Flash, Seedance 2.5, Seedance 2.0, Seedance 2 Fast, Seedance 2 Mini, Grok Imagine, Google Veo 3).
- Calling the hosted Streamable HTTP MCP endpoint (`https://movoa.ai/api/mcp`) or OpenAPI 3.1.0 REST endpoints (`https://movoa.ai/api/v1/openapi.json`) from coding agents or scripts.

## Prompt Structure Checklist

Write every shot prompt in four ordered clauses so motion and synced sound align in a single pass:

1. **Camera & framing**: shot size, lens motion, and aspect ratio (`16:9` widescreen or `9:16` vertical).
2. **Subject & action**: concrete visible movement within the clip duration (avoid cramming three unrelated scenes into one 5-second beat).
3. **Lighting & environment**: time of day, weather, color palette, and texture cues.
4. **Synced sound & dialogue**: explicit foley, room tone, and short spoken lines in quotes when dialogue is desired.

## Model Selection Guide

- **MiniMax H3** (`https://movoa.ai/video/minimax-h3`): fast text-to-video and image-to-video with native synced sound; included with unlimited relaxed-queue iteration on paid plans.
- **Seedance 2.6** (`https://movoa.ai/video/seedance-2-6`): watermark-free 4K scenes up to 30 seconds with synced sound from text or multi-reference photos.
- **Seedance 2.6 Flash** (`https://movoa.ai/video/seedance-2-6-flash`): high-frequency 480p/720p/1080p synced-audio clips for rapid story beats and hooks.
- **Seedance 2.5** (`https://movoa.ai/video/seedance-2-5`): single continuous take up to 30 seconds for uninterrupted camera moves.

## Calling Movoa via Streamable HTTP MCP

1. Point the MCP client at `https://movoa.ai/api/mcp` (setup guide: https://movoa.ai/mcp).
2. Call `tools/list` to inspect the currently available generation and status tools (no API key required for discovery).
3. Authenticate generation calls with OAuth or a Bearer API key (`MOVOA_API_KEY`) from a paid plan (plan overview: https://movoa.ai/pricing).
4. Submit the generation job, store the returned task ID, and poll until completion to retrieve the MP4 URL.

## Live Verification Commands

Run the bundled CLI to verify endpoint reachability before generating clips:

```bash
node bin/movoa-kit.mjs inspect-mcp
node bin/movoa-kit.mjs inspect-openapi
```

## Reference Endpoints

- Studio homepage: https://movoa.ai/
- Pricing & plans: https://movoa.ai/pricing
- OpenAPI 3.1.0 schema: https://movoa.ai/api/v1/openapi.json
- Hosted MCP endpoint: https://movoa.ai/api/mcp
- Commercial video workflows: [AI commercial generator](https://movoa.ai/video/ai-commercial-generator)
- Full crawler documentation: https://movoa.ai/llms.txt
