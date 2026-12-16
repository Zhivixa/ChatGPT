# ORAX MCP Gateway

[Platform](../../docs/MCP-PLATFORM.md) · [ORAX architecture](../../plugins/orax/ARCHITECTURE.md)

| Tool | Scope |
| --- | --- |
| get_orax_capabilities | Public module inventory |
| plan_orax_route | Categorical planning; never authorization |
| check_orax_updates | Fixed ORAX release lookup via existing Plugin Services |

Candidate Worker: `orax-mcp`. Existing `plugin-services` deployment remains unchanged.

From repository checkout, use Node.js 22+ and run in this directory:

```sh
npm ci
npm test
npm run check
npm run dev
```

Initial dependency installation, local MCP smoke and dry-run build passed; the reviewed lockfile is committed. Verify the locked CI run before deployment. Live hosted MCP acceptance follows the approved test deployment. Do not deploy to production before the required acceptance gates pass. No private operations, OAuth provider or connector delegation are enabled. Configure domain verification secret only if required by the host. Never submit personal context to public tools.

## Cloudflare Workers Builds — after validation and approval

| Setting | Value |
| --- | --- |
| Repository | Zhivixa/ChatGPT |
| Worker name | orax-mcp |
| Test branch | feature/orax-unified-mcp-core, only after approved locked validation |
| Production branch | main, after approved merge and acceptance |
| Root directory | services/orax-mcp |
| Build command | npm ci && npm test && npm run check |
| Deploy command | npm run deploy |
| Watch paths | services/orax-mcp/**, shared/mcp-gateway/**, plugins/orax/core/** |
| Runtime secrets | None for public tools; domain challenge only if requested |
| Build variable | NODE_VERSION=22 |
| Non-production previews | Disabled initially |

Verify the actual assigned HTTPS hostname, /health, MCP discovery, route validation and update-unknown behavior before creating a plugin connection. Full checkout and build-time access to sibling source directories are required. Do not expose private operations through this public candidate.

[Non-deploying validation workflow](../../.github/workflows/mcp-platform-check.yml).
