# MCP integration and versioning acceptance record

**Executed:** 2026-12-10  
**Scope:** AI Collaboration 0.8.2 / Zhivixa Plugin Services 1.0.2  
**Decision:** Direct deployed MCP API acceptance PASS (6/6 requested calls). Native ChatGPT integration and clean end-user installation remain open. This is a historical acceptance baseline, not a claim that all future deployments pass.

## Architecture and configuration

- Publisher catalog: [releases.json](https://github.com/Zhivixa/ChatGPT/blob/main/releases.json).
- Public Worker: `https://plugin-services.zhivixa.workers.dev`; MCP route: `/mcp`.
- Transport: Streamable HTTP; JSON-RPC 2.0; observed protocol negotiation 2025-03-26; POST requests accept application/json and text/event-stream.
- Both plugin MCP manifests (.mcp.json and mcp.json) declare the same public endpoint, streamable-http and auth type none. No credentials are required for this public release service.
- Initialize, preserve Mcp-Session-Id if returned, send notifications/initialized, then tools/list and tools/call. Use the negotiated MCP-Protocol-Version header.
- The three advertised tools are read-only and non-destructive by annotation; their release data is public. No private context or credentials should be sent.
- The Worker serves a GitHub deployment snapshot, not an installed-plugin inventory or Marketplace publication status. A release check does not install an update.
- Root GET returned online/version 1.0.2; browser GET /mcp returned JSON-RPC error -32000 "Method not allowed." This is consistent with a POST-only invocation endpoint, not an outage. HTTP status for that browser GET was not captured.
- Actual Cloudflare dashboard settings, account identifiers, secrets and deployment pipeline internals were not inspected or recorded.

## Acceptance matrix

| ID | Test | Observed result | Status |
|---|---|---|---|
| NET-01 | Public DNS/HTTPS and root health | Browser received online, 1.0.2 | PASS |
| MCP-01 | Endpoint reachability | Browser returned structured JSON-RPC method error | PASS |
| MCP-02 | Initialize | Protocol 2025-03-26, server 1.0.2, tools.listChanged true | PASS |
| MCP-03 | Initialized notification and tools/list | Subsequent discovery succeeded; all three tools listed | PASS |
| MCP-04 | get_plugin_catalog | HTTP 200; GitHub deployment snapshot; 0.8.2 | PASS |
| MCP-05 | get_release_notes | HTTP 200; 0.8.2, release-ready, matching source commit and notes | PASS |
| VER-01 | 0.7.0 | HTTP 200; update_available true | PASS |
| VER-02 | 0.8.1 | HTTP 200; update_available true | PASS |
| VER-03 | 0.8.2 | HTTP 200; update_available false | PASS |
| VER-04 | 0.8.3 | HTTP 200; update_available false; no downgrade offered | PASS |
| CAT-01 | Deployed catalog vs GitHub | Pinned and then-current main catalogs same blob SHA and content | PASS |
| CAT-02 | Pinned manifest | Name ai-collaboration and version 0.8.2 match catalog | PASS |
| HOST-01 | Native ChatGPT tool availability | Tools not exposed in original test session; direct calls from Windows succeeded | OPEN / BLOCKED in original session |
| HOST-02 | Independent clean installation and onboarding | Not executed in this test | OPEN |

All six requested tool calls returned HTTP 200 and successful JSON-RPC tool results. Release notes were observed in the standalone notes call and version checks. An earlier DNS failure was not supported by a recorded tool execution and is not relied upon. The direct test was performed by the operator from Windows PowerShell, with screenshots reviewed; GitHub source comparisons were performed through the GitHub connector. No updates, configuration changes or deployments were made during the test.

## Provenance

- Deployed catalog commit: [96bcc8b30b7b0667f1b881707653d83413c603c4](https://github.com/Zhivixa/ChatGPT/blob/96bcc8b30b7b0667f1b881707653d83413c603c4/releases.json)
- Plugin source commit: [e495eef6ebfca41680870674f8762f2b04faa31f](https://github.com/Zhivixa/ChatGPT/blob/e495eef6ebfca41680870674f8762f2b04faa31f/plugins/ai-collaboration/plugin.json)
- Catalog blob SHA at both refs: `eead9781ab109cbc4b88b9f5971aa938bda48d4a`.
- Catalog package SHA-256 (declared, archive bytes not independently hashed here): `d9716a70587271f454c46b8c1c0ec479bb97c1d4a54e54272f2dd79644116fc8`; declared size 104045 bytes.
- Version verified in private host registration: 0.8.2; no account identifiers retained.
- Evidence: [sanitized response excerpts](evidence-2026-12-10.json). They are transcriptions of visible fields, not raw logs or synthetic executions. Original screenshots contain unrelated private UI and are intentionally not published.
- Reusable test: [PowerShell regression harness](test-mcp.ps1). This consolidated harness was authored after the test; it has not itself been executed in this environment.

## Release gate and retest policy

No demonstrated need to modify the tested Worker, MCP schema or version comparison implementation. Do not bump versions or redeploy solely because of this record. Reuse these PASS results for the same verified artifacts and deployment; do not repeat full manual acceptance for an unchanged baseline. For a new release or deployment, verify the current catalog and pinned manifest, then rerun relevant automated smoke/regression tests if Worker code, transport, endpoint, auth, tool schema, release comparison logic, snapshot or host behavior changes. A docs-only commit need not invalidate the baseline. A stale catalog, missing pinned commit, or changed manifest requires investigation. Do not equate a GitHub branch tip with a deployed snapshot. Negative/invalid-input cases, exhaustive protocol conformance and archive checksum verification were outside this test. Native ChatGPT discovery and actual calls, clean installation, and user-context workflows must be accepted separately before full product sign-off.

No personal information, account IDs, local paths, credentials, tokens, security keys, or original screenshots are included in these documents.
