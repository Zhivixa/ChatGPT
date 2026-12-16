# Shared MCP Gateway Framework

[Platform and new-plugin integration](../../docs/MCP-PLATFORM.md)

| Contract | Purpose |
| --- | --- |
| createGateway | Register explicit tools and invoke validated handlers |
| listPublic | Discover public read-only tools |
| authenticate / authorize | Application-supplied verified identity and resource policy; fail closed |
| GatewayError | Fixed diagnostic codes |

Transport-independent JavaScript ESM library. No independent Worker, npm publication, storage or credential service. Consumers supply strict schemas and trusted handlers. Authentication interfaces are not an implemented identity provider.

Run `npm test` from this directory with Node.js 22+. Cloudflare transport is implemented by the consuming service.
