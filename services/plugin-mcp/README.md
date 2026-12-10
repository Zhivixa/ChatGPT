# Zhivixa Plugin Services

A stateless, read-only Remote MCP server for public plugin release information. It uses Cloudflare Workers and the public release catalog. No account connection, OAuth, API keys, user data, database, Durable Objects or background jobs are required. The service does not install plugins or detect installed versions. It is the standard shared update-management core under [ADR-001](../../docs/ADR-001-SHARED-PLUGIN-UPDATE-CORE.md). Its use at runtime remains optional, with public GitHub retrieval as fallback. Canonical MCP endpoint: https://plugin-services.zhivixa.workers.dev/mcp.

## Deploy using Cloudflare Workers Builds

1. In Workers & Pages, select Create application, then connect a GitHub repository (not Pages).
2. Authorize only this repository and select Zhivixa/ChatGPT.
3. Set Worker name to plugin-services, production branch to main, root directory to services/plugin-mcp, build command blank, deploy command to npm run deploy. Allow the default build token and dependency installation. Disable non-production builds if not needed.
4. Deploy. Under Settings > Domains & Routes, confirm the workers.dev route is enabled. Use the assigned hostname, not an assumed name.
5. Under Settings > Build, keep all build watch paths enabled, or include services/plugin-mcp/** and releases.json. Keep the Workers Free plan.

## Smoke tests

- GET /health: expect service name, status online and version 1.0.2.
- Connect MCP Inspector or an MCP-capable client to /mcp using Streamable HTTP, no authentication. Expect get_plugin_catalog, check_for_updates and get_release_notes.
- Call check_for_updates with plugin_id ai-collaboration and installed_version 0.4.1: expect update_available true when 0.5.0 is current. Repeat with 0.5.0: expect false when 0.5.0 is current. Test an unknown plugin ID: expect an error.
- To verify a domain in OpenAI, set OPENAI_APPS_CHALLENGE as a Worker runtime variable to the exact challenge token given by the submission portal. Deploy the setting, then GET the exact challenge URL provided by OpenAI. The response must be plain text and match the token. Never commit the value.

## Maintenance

The catalog is bundled at build time. The build validates releases.json against each exact pinned Git commit manifest; it fetches the public commit if a shallow clone lacks it. A validation failure stops deployment. MCP tools never fetch GitHub at runtime. Include releases.json and services/plugin-mcp/** in build watch paths (or keep all paths enabled), so catalog changes automatically redeploy the Worker. A failed or delayed deployment continues serving the previous verified snapshot; catalog_commit identifies that snapshot. No autonomous installation or updater is implemented. Changes in MCP tools may require a new OpenAI scan or review. Hosting is free only within Cloudflare's applicable limits.

The service uses the Cloudflare stateless MCP handler documented at https://developers.cloudflare.com/agents/model-context-protocol/apis/handler-api/. Direct dependency versions are pinned; a lockfile and build validation remain pending until dependencies can be installed. Initial v1.0.0 deployment, public health endpoint and discovery of all three MCP tools were confirmed via Cloudflare screenshots on 2026-12-09. Catalog execution returned a generic release verification error. v1.0.1 adds fixed diagnostic codes, bounded requests and an anonymous GitHub Contents API fallback for failed raw file retrieval. Successful live execution of the new version remains unverified. v1.0.1 returned CATALOG_RAW_NETWORK / CATALOG_API_NETWORK in the live test. v1.0.2 removes runtime GitHub fetches and bundles a validated deployment snapshot. On 2026-12-09, v1.0.2 automatic deployment and all four positive functional tests passed in Cloudflare AI Playground: catalog retrieval, newer version detection (0.4.1 vs 0.5.0), equal version (0.5.0), and release notes. Verified deployed catalog commit: a95f6710f958abce9b7a2e18905481628b470e7b. Negative cases, lockfile, OpenAI verification and per-plugin integration remain pending. The current AI Collaboration v0.5.0 source package remains unchanged.

## Release consistency gate

Every deployment checks the stable version ordering, pinned source manifest and complete versioned ZIP against `releases.json`, `packages/index.json`, SHA-256 sidecar, byte-for-byte pinned Git source, compatibility manifest, changelog and running-version guide. An invalid or stale catalog/index stops the build; the previous deployed snapshot remains online. Keep `releases.json`, `packages/**` and `services/plugin-mcp/**` in Workers Builds watch paths (or keep all paths enabled). No runtime GitHub requests or new credentials are needed. The public release catalog is the source of truth; verify the deployed MCP snapshot separately after a release.
