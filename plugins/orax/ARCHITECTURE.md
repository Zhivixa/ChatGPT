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

Foundation only. Existing AI Collaboration MCP is public release management, not a private-context service. Operational MCP must be implemented and tested; source copying does not prove parity. Existing workspace installer, release catalog and live service remain unchanged. Next: complete Core migration and regression tests, then domain adapters.
