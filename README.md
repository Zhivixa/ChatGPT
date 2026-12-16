# ChatGPT

Public development and release-source repository for reusable Zhivixa ChatGPT skills and plugins.

All contributions must follow the [Plugin Development and Distribution Policy](AGENTS.md). Plugins must be generic and configurable; personal and organization-specific data must remain outside this repository.

## Where to keep project work

Choose the approved system of record for each project or company.

| Work | Where to keep it |
| --- | --- |
| Workflows and instructions for doing the work, including implementation notes, build procedures and runbooks | Document them in the GitHub repository that owns the work. |
| Project and product management documents, including requirements, roadmaps, plans, status reports and decision records about product scope or priorities | Keep them in the approved project documentation system. Link related work items and supporting records. |
| Research | Explore the question in ChatGPT. When the research produces a document, save its conclusions and supporting sources in the owning repository for technical work, or in the approved company documentation system for product and management work. |

When a document serves both audiences, maintain one copy in the location that owns it and link to it from the other. Share the link to the saved document when delivering the result.

## Plugins


- [`plugins/ai-collaboration/`](plugins/ai-collaboration/) — AI Collaboration plugin (v0.8.2, Hybrid) — overview, guided setup, demos, and durable subject checkpoints in user-selected private storage (GitHub, Google Drive, and other supported providers).

Each plugin directory contains its own manifest and bundled skills; older packages may include `.codex-plugin` compatibility configuration. Versions above describe the source inventory, not verified public publication status. Each plugin has its own changelog.

- [`plugins/orax/`](plugins/orax/) — ORAX 0.4.0 private acceptance candidate; seven skills and public MCP gateway. Not a catalog release.

## Shared services

- [Zhivixa Plugin Services](services/plugin-mcp/) — the standard shared update-management core for all current and future plugins, hosted on Cloudflare Workers. Service v1.0.2 passed live catalog, version comparison and release notes tests. Optional at runtime, with public GitHub fallback.
- [Shared Plugin Update Management Core — ADR-001](docs/ADR-001-SHARED-PLUGIN-UPDATE-CORE.md) — mandatory development and release architecture. Existing packages adopt it in their next approved releases.

## Publishing

The accepted [Plugin Development, Release and Distribution Strategy](docs/PLUGIN-RELEASE-STRATEGY.md) governs all plugins.

Download a complete versioned plugin ZIP from [packages/](packages/README.md) or the [package index](packages/index.json). Verify SHA-256 and use ChatGPT and Plugin Creator where supported. If direct binary download is unavailable, download in your browser and attach the ZIP to ChatGPT. Source reconstruction is a fallback only. No GitHub connection is required for public retrieval. Use the [release catalog](releases.json) for released versions. GitHub changes alone do not update installed plugins. Public Marketplace distribution is optional for eligible plugins.

### Install AI Collaboration

Copy this prompt into ChatGPT:

> Find the latest verified release of AI Collaboration in https://github.com/Zhivixa/ChatGPT using releases.json and packages/index.json. Download and verify its complete ZIP, then use Plugin Creator to create it if missing. Complete installation using the plugin page if required; if installed, verify its version and keep or update the same plugin identity with my approval. Never downgrade or create a duplicate.

Requires a ChatGPT account with plugin creation available. The GitHub source release is independent of OpenAI Marketplace publication. Independent account and scheduled-update tests remain pending.

Never commit credentials, API keys, access tokens, or other secrets.

Keep personal information, private configuration, and organization-specific content outside this source repository.

## Shared MCP platform

[Architecture and new-plugin integration](docs/MCP-PLATFORM.md) — reusable gateway library, existing shared update service, and independent plugin gateways in this repository.

## ORAX clean-install acceptance

Use [ORAX private package validation](https://github.com/Zhivixa/ChatGPT/actions/workflows/orax-private-package.yml) on `main`. Select a successful main run and download its `orax-private-candidate` artifact. Extract the inner ZIP and SHA-256 sidecar. Verify the ZIP checksum and install the ZIP through the supported private plugin creation flow. Do not upload the outer artifact wrapper or the entire repository.

Preserve the old package and user-owned context before removing a test installation. Prefer uninstalling or disabling legacy plugins for isolation rather than deleting their release history. Do not delete personal storage, configuration, connectors or scheduled tasks as part of a clean plugin test. Test host skill activation and actual MCP tool discovery in a fresh chat. If access fails, record the exact missing tool or error; do not infer that reinstalling fixes it. No public release, automatic update, migration or retirement is implied by merging this source.

## ORAX default collaboration preference

During an explicitly approved setup or cutover, use a single Personalization / Custom Instructions block with the existing AI Collaboration delimiters. Replace the old activation preference with:

> Use ORAX in Default Mode for relevant ongoing subjects across Chat, Work and other supported ChatGPT surfaces. Organize related conversations and projects, recover verified context, track decisions and continue from the latest authorized checkpoint. Prefer Chat; use Work when requested or agreed. Answer unrelated one-off questions directly.

Retain the user's existing verified storage, formats, privacy rules, explicit checkpoint-save consent, fallback authorization and any unrelated instructions. Respect explicit opt-outs and actual host/tool availability. This preference does not guarantee implicit plugin invocation, grant connector permissions or authorize storage writes. Do not create a duplicate configuration block or require new storage setup merely because ORAX replaces the collaboration workflow.
