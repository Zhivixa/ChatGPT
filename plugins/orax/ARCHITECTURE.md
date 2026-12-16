# ORAX architecture and migration gates

Owner-approved direction: one independent ORAX product in this repository, AI Collaboration at its Core, independently extensible domain modules, eventual consolidation after successful verification. Public source contains only generic configuration and synthetic examples.

## Layers and contracts

1. **Core** — one Unified Context & Continuity workflow for all relevant subjects, including projects; shared source-of-truth, privacy, consent, conflict and verification contracts. External Personal Context Persistence is optional and independent; only Enabled uses the explicitly configured verified private root. Disabled/Unconfigured blocks personal-store access and fallback without preventing authorized project-native work. Preserve legacy opt-outs and connected settings. Project records remain in their owning system; cross-project aggregation verifies each scope independently. No automatic duplicate storage.
2. **Modules** — project management is planning and work coordination, not checkpoint ownership. Software development covers coding, architecture, review, testing, Git, database, security, performance, CI/CD and release preparation. Workspace is an adapter for registered organizations and their domain policies. Other modules remain independently selectable.
3. **Integration** — host skills/connectors, authenticated operational MCP (future), approved tool adapters, Cloudflare Worker hosting. A route is never authorization. No credentials in source, no arbitrary execution relay, no secret logging, no private data in public catalog tools.
4. **Storage** — preserve existing configured private root and checkpoint formats; reconcile canonical sources before writes. Explicit authorization, stable IDs, revision checks and read-back are required for writes; fallback protects previously approved checkpoints only, and retries on later relevant invocation.

## Delivery gates

- A: independent source, module registry and route contract; verify no change to existing release or deployment.
- B: full AI Collaboration parity; preserve reference inventory, adapt optional-storage setup/help/identity/update wording without altering existing user configuration. Verify no-connection, read-only, private writes, conflict, fallback and deferred recovery.
- C: unified continuity and registered Workspace policy parity; validate exact project identity, approvals, audience isolation and native permissions.
- D: independently usable project management and software development, reusable skills, language profiles, scope composition; verify standalone and registered routes.
- E: authenticated operational MCP design, least privilege, tenant isolation, explicit tool schemas, authorization, error redaction, no private logging, revocation, transport and client acceptance. Keep public update service unchanged. Approve hosting and deployment separately.
- F: package validation, test matrix, independent account/device acceptance, compatibility and rollback. No live migration until explicit approval; preserve prior configurations and verify each store. No deletion or uninstallation until separately authorized after successful cutover; retain historical released packages and migration guidance.

## Current checkpoint

Gate A: source foundation complete. Gates B/C: AI Collaboration and standalone project continuity guidance merged into Unified Continuity; optional personal persistence and setup adapted. Pure routing and persistence planning tested; live behavior and registered Workspace adapter parity remain unverified. Existing AI Collaboration MCP is public release management, not a private-context service. Operational MCP must be implemented and tested; source copying does not prove parity. Existing workspace installer, release catalog and live service remain unchanged. Next source gate: finish C, registered Workspace adapter and policy acceptance, then independent domain modules and authenticated MCP. Gate B live acceptance remains mandatory before any release or retirement.

## Core migration validation — 2026-12-16

- Source revision tested: `1b2c8f371402a37000685e66a90cc1b52bbc7be0`. All ten active Core files were read back; 33 relative Markdown references resolved, and ten source-level compatibility checks passed. Five reference files retain identical source blobs; four have targeted compatibility and release-identity changes.
- Earlier routing test execution was reported, but independently reproducible evidence is established by the superseding unified routing validation below.
- Preserve the legacy delimiters and fallback identity; no personal configuration or data was migrated. The unreleased ORAX identity cannot check or apply another plugin's releases.
- The `migration/` directory is a non-executable development baseline; exclude it from distributable packages. Bundle the active `skills/orax-core/` references, not both copies. Packaging, manifest validation in the actual host, independent account/device tests, setup, private connector writes, recovery and conflict handling remain pending. Use synthetic data or explicitly authorized isolated test storage, never the production context root for destructive or outage tests.
- No merge, deployment, installation, private checkpoint, credential or storage change was performed. Retire neither predecessor until verified replacement and separately approved cutover.

## Unified continuity decision and validation — 2026-12-16

Owner approved a single continuity capability for ongoing chats, research and projects, with independently optional external personal storage. Default relevant use remains constrained by host selection and existing opt-outs. The onboarding explains that storage unlocks richer durable recovery, organized summaries, decisions, portable handoffs and backup, subject to access and explicit save consent. No forced setup, default personal-store opt-in or transcript capture. Existing private configurations and native project formats are preserved. Turning storage off pauses personal reads, writes and fallback retries; separately authorized project-native work remains available.

- Common contract: `skills/orax-core/references/unified-continuity.md`. It combines prior AI Collaboration and four Workspace project-continuity skill responsibilities with standalone checkpoint, delta planning, decision history, baseline reconciliation, audience isolation and handoff rules.
- Pure planner: `core/persistence.mjs`, `core/router.mjs`, `core/registry.mjs`; all scopes share one core; eligibility is not execution authority. Four states: unconfigured, disabled, enabled, manual.
- Actual Node.js v22.16.0 execution: ten tests passed, zero failed, at code revision `2d314d96dce76d2c07f47032d9d75a2788c33407`. All four local code/test Git blob SHA values matched the files fetched at that revision. Source-level link check: 11 active skill files, 33 relative links resolved before final wording corrections. No host or storage I/O tested.
- Next: integrate and validate the registered Workspace adapter without bypassing its organization policy; then domain modules, authenticated MCP, and independent account/device acceptance. No deployment, install, migration or predecessor retirement authorized by this change.

## Setup confirmation UX — 2026-12-16

Owner approved the existing benefit explanation and requested Enable External Context Storage be initially selected in new unconfigured setup, with a single Continue action confirming either radio choice. This supersedes the earlier no-preselection UX only; no implicit consent. The selected radio value is separate from the actual persistence state. Until confirmation there is no provider discovery, connection, creation, read, write or retry; confirming Enable starts provider selection and verification, not automatic persistence or checkpoint saves. Confirming Disable skips provider setup. Preserve existing confirmed preferences and the user's changed selection. In hosts without interactive controls, use explicit conversational confirmation. The pure setup planner is not a host-rendered UI; verify install/first-use and button behavior during client acceptance.

Validation: Node.js v22.16.0 `node --test setup.test.mjs`: 6 passed, 0 failed. Exact local Git blob hashes matched setup.mjs, setup.test.mjs and persistence.mjs at revision `4c4cb0e2b4575b7b019454148c7f218a91e77323`. Tested initial recommendation without authorization, both confirmed routes, unconfirmed selection, existing preferences and invalid input. Actual host UI, connection and installation remain untested.
