---
name: kling-ai
description: Generate and edit AI videos, images, and audio using Kling AI official hosted Remote MCP (Global & China Mainland) with OAuth 2.1 preflight, credit checks, draft-to-final upscaling, and async task polling.
version: 1.0.0
license: MIT
---

# Kling AI Workflow Skill

Use the `kling-ai` (Global: `https://kling.ai/mcp/plugin`) or `kling-ai-cn` (China Mainland: `https://klingai.com/mcp/plugin`) Remote MCP tools for media creation.

## Step 1: Account & Quota Preflight (Read-Only)

1. Confirm the user is authenticated via `/mcp` for their matching account region (`kling.ai` vs `klingai.com`).
2. Call `who_am_i` to inspect active capabilities, supported models (such as Kling Video 4.5 Preview, 4.0, 3.0, and Image 4.0), and parameter schemas.
3. Call `query_membership_and_credits` before proposing paid jobs.

## Step 2: Confirm Spend Before Submitting

Never submit credit-consuming generation calls (`text_to_video`, `image_to_video`, `omni_ref_video`, `motion_control`, `text_to_image`, `image_to_image`, `draft_to_final_video`) without explicit user confirmation of:
- Target model and mode (for multi-shot or preview iteration, prefer drafting before upscaling with `draft_to_final_video`)
- Aspect ratio, duration, and prompt/reference assets (upload local files first via `file_upload` or manage reusable subjects with `element_create`)

## Step 3: Submit Once & Poll Cleanly

1. Submit the approved job once and record the returned `generationId`.
2. Poll `query_tasks` at reasonable intervals (`15-30s` with exponential backoff) until terminal completion (`works[].url`).
3. Present final deliverable URLs and asset metadata clearly to the user.
