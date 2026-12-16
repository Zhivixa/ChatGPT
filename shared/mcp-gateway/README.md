# Shared MCP Gateway Framework

[Platform and new-plugin integration](../../docs/MCP-PLATFORM.md)

| Contract | Purpose |
| --- | --- |
| createGateway | Register explicit tools and invoke validated handlers |
| listPublic | Discover public read-only tools |
| authenticate / authorize | Application-supplied verified identity and resource policy; fail closed |
| GatewayError | Fixed diagnostic codes |
| createPublicMcpFactory | Fresh MCP server; register public read-only tools only |
| createUpdateBridge | Fixed plugin identity, verified public release response, no private data |

Transport-independent JavaScript ESM library. No independent Worker, npm publication, storage or credential service. Consumers supply strict schemas and trusted handlers. Authentication interfaces are not an implemented identity provider.

Run `npm test` from this directory with Node.js 22+. Cloudflare transport is implemented by the consuming service.

## Consumer imports

From `services/<id>-mcp/src/index.ts`:

```ts
import {createGateway} from "../../../shared/mcp-gateway/src/index.mjs";
import {createPublicMcpFactory} from "../../../shared/mcp-gateway/src/mcp-adapter.mjs";
import {createUpdateBridge} from "../../../shared/mcp-gateway/src/update-bridge.mjs";
```

Use [ORAX gateway](../../services/orax-mcp/src/index.ts) as the working source pattern. Supply the plugin ID at build time and the SDK client factory; never accept caller-selected URLs or credentials in public update tools.
