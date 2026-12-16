# Zhivixa MCP platform

![Platform layers](assets/mcp-platform.svg)

Canonical source: this repository. No separate framework repository or npm publication is required.

| Product | Source | Runtime |
| --- | --- | --- |
| Shared Gateway Framework | [shared/mcp-gateway](../shared/mcp-gateway/) | Bundled library |
| Plugin Services | [services/plugin-mcp](../services/plugin-mcp/) | Existing public update Worker |
| ORAX | [plugins/orax](../plugins/orax/) | Host skills and authorized connectors |
| ORAX Gateway | [services/orax-mcp](../services/orax-mcp/) | Hosted test Worker |

## New plugin integration

| Step | Action |
| --- | --- |
| 1 | Create an independent plugin identity under `plugins/<id>/`. Follow [release policy](../AGENTS.md). |
| 2 | For release checks only, use the existing shared update MCP. Do not create another update service. |
| 3 | If operational tools are needed, create `services/<id>-mcp/` and import the shared library at build time. |
| 4 | Register explicit input/output schemas, fixed tool names, access policy and handlers. Public tools must be read-only and non-sensitive. |
| 5 | If one MCP endpoint is required by the host, expose the plugin gateway and delegate public release checks to the shared update service. No private arguments or tokens are forwarded. |
| 6 | Test source, transport, host compatibility and permissions; deploy independently only after approval. |
| 7 | Register validated releases in the existing catalog; preserve explicit installation consent. |

## Integration paths

![MCP connections](assets/mcp-connections.svg)

| Plugin type | Host connection | Release lookup |
| --- | --- | --- |
| Skills-only | None required; shared update MCP optional | Shared catalog or public GitHub fallback |
| Operational MCP | Verified plugin-specific endpoint | Shared update bridge or direct shared MCP when host supports both |
| Private operations | Authenticated endpoint after security review | Public release-only bridge, no forwarded tokens |

Use the [framework consumer imports](../shared/mcp-gateway/README.md#consumer-imports) and [ORAX Worker source](../services/orax-mcp/src/index.ts) as the reusable pattern. Build from a full repository checkout; do not copy the framework into plugin packages.

## Boundaries

- The framework has no runtime, credentials or user storage.
- The update service remains public and release-only; see [ADR-001](ADR-001-SHARED-PLUGIN-UPDATE-CORE.md).
- ORAX currently exposes only public categorical planning and update lookup. Protected operations require verified identity, resource authorization and tenant isolation before exposure.
- Native host connectors remain independent. A Worker does not inherit their credentials.

## Status

ORAX gateway is the first consumer; [hosted public acceptance passed](https://github.com/Zhivixa/ChatGPT/actions/runs/49878713345). The shared library remains local to this repository. Plugin installation, private authentication and operations, live connector workflows and release packaging remain separate gates.
