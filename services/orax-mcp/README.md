# ORAX MCP Gateway

[Platform](../../docs/MCP-PLATFORM.md) · [ORAX architecture](../../plugins/orax/ARCHITECTURE.md)

| Tool | Scope |
| --- | --- |
| get_orax_capabilities | Public module inventory |
| plan_orax_route | Categorical planning; never authorization |
| check_orax_updates | Fixed ORAX release lookup via existing Plugin Services |

Hosted test candidate: `https://orax-mcp.zhivixa.workers.dev/mcp`. Existing `plugin-services` deployment remains unchanged.

From repository checkout, use Node.js 22+ and run in this directory:

```sh
npm ci
npm test
npm run check
npm run dev
```

Locked CI, local MCP smoke, Cloudflare Build and hosted public MCP acceptance passed. Do not deploy to production before the required acceptance gates pass. No private operations, OAuth provider or connector delegation are enabled. Configure domain verification secret only if required by the host. Never submit personal context to public tools.

## Cloudflare Workers Builds — applied test configuration

| Setting | Value |
| --- | --- |
| Repository | Zhivixa/ChatGPT |
| Worker name | orax-mcp |
| Test branch | feature/orax-unified-mcp-core |
| Production branch | main, after approved merge and acceptance |
| Root directory | services/orax-mcp |
| Build command | npm ci && npm test && npm run check |
| Deploy command | npm run deploy |
| Watch paths | services/orax-mcp/**, shared/mcp-gateway/**, plugins/orax/core/** |
| Runtime secrets | None for public tools; domain challenge only if requested |
| Build variable | NODE_VERSION=22 |
| Non-production previews | Disabled initially |

Hosted hostname, /health, MCP discovery, route validation and update-unknown behavior verified. The [candidate MCP connection](../../plugins/orax/mcp.json) is configured in source; host installation remains pending. Full checkout and build-time access to sibling source directories are required. Do not expose private operations through this public candidate.

[Non-deploying validation workflow](../../.github/workflows/mcp-platform-check.yml).

## Hosted acceptance — 2026-12-16

| Check | Result |
| --- | --- |
| Cloudflare build / deploy | Successful; source commit `48440a08b00a9bec591f77ffeef9f542b05244a4` |
| HTTPS / MCP discovery | Passed |
| Scope and persistence plans | 12 combinations passed |
| Module routing | Six passed |
| Negative input / authorization boundaries | Passed |
| Existing shared release service | Catalog, equal/newer version, notes passed |
| ORAX release status | Unknown as expected; positive lookup pending verified publication |

[Hosted acceptance evidence](https://github.com/Zhivixa/ChatGPT/actions/runs/49878713345). Public read-only tools only. ChatGPT installation, domain verification where required, actual connector operations, authentication and migration remain pending.
