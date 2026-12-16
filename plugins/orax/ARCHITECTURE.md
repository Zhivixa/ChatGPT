# ORAX architecture and migration gates

Owner-approved direction: one independent ORAX product in this repository, AI Collaboration at its Core, independently extensible domain modules, eventual consolidation after successful verification. Public source contains only generic configuration and synthetic examples.

## Layers and contracts

1. **Core** — peer Chat Continuity and Project Continuity; shared source-of-truth, privacy, consent, conflict and verification contracts. Personal context uses the explicitly configured private root. Project records remain in their owning system; cross-project aggregation verifies each scope independently. No automatic duplicate storage.
2. **Modules** — project management is planning and work coordination, not checkpoint ownership. Software development covers coding, architecture, review, testing, Git, database, security, performance, CI/CD and release preparation. Workspace is an adapter for registered organizations and their domain policies. Other modules remain independently selectable.
3. **Integration** — host skills/connectors, authenticated operational MCP (future), approved tool adapters, Cloudflare Worker hosting. A route is never authorization. No credentials in source, no arbitrary execution relay, no secret logging, no private data in public catalog tools.
4. **Storage** — preserve existing configured private root and checkpoint formats; reconcile canonical sources before writes. Explicit authorization, stable IDs, revision checks and read-back are required for writes; fallback protects previously approved checkpoints only, and retries on later relevant invocation.

## Delivery gates

- A: independent source, module registry and route contract; verify no change to existing release or deployment.
- B: full AI Collaboration parity; preserve reference inventory, adapt setup/help/identity/update wording without altering existing user configuration. Verify no-connection, read-only, private writes, conflict, fallback and deferred recovery.
- C: project continuity and registered Workspace policy parity; validate exact project identity, approvals, audience isolation and native permissions.
- D: independently usable project management and software development, reusable skills, language profiles, scope composition; verify standalone and registered routes.
- E: authenticated operational MCP design, least privilege, tenant isolation, explicit tool schemas, authorization, error redaction, no private logging, revocation, transport and client acceptance. Keep public update service unchanged. Approve hosting and deployment separately.
- F: package validation, test matrix, independent account/device acceptance, compatibility and rollback. No live migration until explicit approval; preserve prior configurations and verify each store. No deletion or uninstallation until separately authorized after successful cutover; retain historical released packages and migration guidance.

## Current checkpoint

Gate A: source foundation complete. Gate B: active AI Collaboration workflow and nine references migrated; source-level validation passed, live behavior parity remains unverified. Existing AI Collaboration MCP is public release management, not a private-context service. Operational MCP must be implemented and tested; source copying does not prove parity. Existing workspace installer, release catalog and live service remain unchanged. Next source gate: C, project continuity and registered Workspace adapter. Gate B live acceptance remains mandatory before any release or retirement.

## Core migration validation — 2026-12-16

- Source revision tested: `1b2c8f371402a37000685e66a90cc1b52bbc7be0`. All ten active Core files were read back; 33 relative Markdown references resolved, and ten source-level compatibility checks passed. Five reference files retain identical source blobs; four have targeted compatibility and release-identity changes.
- The exact registry, router and test files were reconstructed locally and matched their Git blob SHA before running `node --test router.test.mjs` under Node.js 22.16.0: four tests passed, zero failures. These tests exercise pure routing, not live model behavior, storage or MCP.
- Preserve the legacy delimiters and fallback identity; no personal configuration or data was migrated. The unreleased ORAX identity cannot check or apply another plugin's releases.
- The `migration/` directory is a non-executable development baseline; exclude it from distributable packages. Bundle the active `skills/orax-core/` references, not both copies. Packaging, manifest validation in the actual host, independent account/device tests, setup, private connector writes, recovery and conflict handling remain pending. Use synthetic data or explicitly authorized isolated test storage, never the production context root for destructive or outage tests.
- No merge, deployment, installation, private checkpoint, credential or storage change was performed. Retire neither predecessor until verified replacement and separately approved cutover.
