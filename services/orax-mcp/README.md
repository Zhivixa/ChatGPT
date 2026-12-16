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
npm install
npm test
npm run check
npm run dev
```

Dependency resolution, lockfile, transport build and live MCP acceptance must be verified before deployment. Do not deploy until those gates pass. No private operations, OAuth provider or connector delegation are enabled. Configure domain verification secret only if required by the host. Never submit personal context to public tools.
