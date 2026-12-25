# kling-ai

Official Qwen Code extension for **Kling AI** via hosted Streamable HTTP Remote MCP + OAuth 2.1 (PKCE + DCR, zero local dependencies or static API keys required).

## Endpoints

Use the endpoint matching where your Kling AI account signs in:

- **Global (`kling.ai`)**: `https://kling.ai/mcp/plugin` ([guide](https://kling.ai/app/mcp/guide))
- **China Mainland (`klingai.com`)**: `https://klingai.com/mcp/plugin` ([guide](https://klingai.com/app/mcp/guide))

By default, `qwen-extension.json` registers `kling-ai` against the Global endpoint (`https://kling.ai/mcp/plugin`). If you use a China Mainland (`klingai.com`) account, either update `httpUrl` in `qwen-extension.json` to `https://klingai.com/mcp/plugin` or add it directly with:

```bash
qwen mcp add --transport http kling-ai-cn https://klingai.com/mcp/plugin
```

## Install

Copy or symlink `extensions/kling-ai` into your Qwen Code extensions directory (or install from this directory), then start Qwen Code and authorize via `/mcp` OAuth in your browser.

## Capabilities

- **Video Generation**: Kling Video 4.5 Preview, 4.0, 3.0 (`text_to_video`, `image_to_video`, `omni_ref_video`, `motion_control`, `draft_to_final_video`)
- **Image Generation**: Kling Image 4.0 & O1 (`text_to_image`, `image_to_image`)
- **Audio & Assets**: Audio 1.0, reusable `Elements`, `file_upload`, `who_am_i`, `query_membership_and_credits`, and `query_tasks`
