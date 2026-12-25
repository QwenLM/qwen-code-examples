# Kling AI Extension

This extension connects Qwen Code to Kling AI's official hosted Streamable HTTP Remote MCP server (`https://kling.ai/mcp/plugin` for Global, `https://klingai.com/mcp/plugin` for China Mainland).

## Routing Rules

- Use the `kling-ai` skill whenever the user asks to generate, edit, storyboard, or upscale videos, images, or audio with Kling AI, or inspect Kling account credits, Elements, or generation tasks.
- Always run a read-only preflight (`who_am_i` and `query_membership_and_credits`) before proposing or submitting paid generation jobs.
- Because generation consumes user Kling AI credits, always summarize the planned model, prompt/settings, and region endpoint and obtain explicit user approval before submitting any generation call (`text_to_video`, `image_to_video`, `text_to_image`, `image_to_image`, `omni_ref_video`, `motion_control`, `draft_to_final_video`).
- Never suggest scraping or static API-key workarounds when OAuth 2.1 browser authorization is required via `/mcp`; verify which account region (`kling.ai` vs `klingai.com`) the user holds and confirm the trailing `/mcp/plugin` path is preserved.
