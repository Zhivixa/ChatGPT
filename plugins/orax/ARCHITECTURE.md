# ORAX architecture and migration gates

## Superseding 0.6.1 routing correction

Core owns the standalone-by-default rule for every subject. All-in-One Workspace is an optional adapter entered only on explicit subject-specific request or an already verified, user-confirmed binding for that subject. Organization ownership and unrelated history never trigger registration or protected policy discovery. The same Core synchronization and native authorization contracts remain intact. No changes to the Workspace installation or runtime framework.

## Superseding 0.6.0 candidate

One Core owns actual Subject Synchronization: full authorized recorded-history recovery, native reconciliation, traceable report, explicit confirmation and pre-action duplicate detection. All six modules delegate; no new context file, host hook or server. The Workspace adapter targets native single-config protocol 3, role-scoped discovery and owner-only policy verification; ORAX owns its domain guidance. No changes to Workspace source or live organizations. Preserve 0.5.0 release history and private identity; guarded update only after exact-version approval and verified package. The following earlier milestones are historical where superseded. Source validation is not live host behavior proof.

## Superseding decision — 2026-12-16 (0.5.0)

Owner-approved: ORAX is skills-only in this phase. Remove MCP configuration and all dedicated gateway/framework dependencies from the distributable package. Preserve the seven active skills, Unified Continuity, native connectors and explicit checkpoint consent. Manual update checks read the original GitHub release catalog and pinned source, then use Plugin Creator only after user consent and verified permissions. No automatic polling, notifications or scheduling. Existing Worker deployments, shared services, and historical source/tests remain untouched and are deferred, not prerequisites. Prior Gate E and historical next steps below are superseded. Validate the minimum package and actual Android/Web/Desktop activation first; only then validate functional workflows and consider publication. No release entry, migration or retirement before approval and verified host acceptance. Feasibility First applies across all domains.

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

Gates A–D: source implementation and Step 10 source validation complete at the pinned revision recorded below. Unified Continuity, optional persistence/setup, organization-bound Workspace loader, six independent domain entry skills and shared engineering guidance are in source. Live behavior, organization-bound policy execution, connector writes and full functional parity remain unverified. The existing shared MCP is public release management, not a private-context service. Next: Gate E, authenticated ORAX operational MCP source implementation for Cloudflare Workers. Keep the existing Worker, release catalog, installed packages and production systems unchanged. No private-data operations or deployment until the actual authentication, authorization and client acceptance requirements are established. Gates B–D live acceptance remains mandatory before release or retirement.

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

## Step 10 — Complete Source Validation (2026-12-16)

Validated revision: `ef1cd576f79921276a8155f299864459fe9663eb` (85 commits ahead of main; 49 ORAX files; no changes outside the ORAX directory at that revision). This is a source-validation gate, not a release certification.

| Check | Result | Evidence / limitation |
| --- | --- | --- |
| Routing and persistence | 12/12 passed | Actual Node.js v22.16.0 test execution, including six module entries, composition, disabled storage and registered loader priority |
| Setup confirmation | 6/6 passed | Actual Node.js v22.16.0 execution, including recommended selection vs explicit consent, both branches and invalid input |
| Local source integrity | 6/6 matched | Git blob hashes of all six executed code/test files equal the exact GitHub blobs at the validated revision |
| Active skills | 7/7 | Core plus six domain entry files; frontmatter names match directories, unique names |
| Active reference files | 14/14 read | Internal path resolution for all 85 Markdown reference occurrences in active skills/references; checked internal anchors in the migrated engineering/profile references |
| Manifest | 7/7 targeted checks | JSON parsed; schema identifier, identity, stable SemVer, author object, interface text, capabilities array and absence of premature MCP declaration. Not full host schema validation. |
| AI Collaboration migration baseline | 10/10 matched | Original Git blob SHAs from pinned AI Collaboration 0.8.2 preserved |
| Engineering migration | 18/18 matched | All source skill bodies and provenance blobs verified after the documented common-gate and standalone-scope transformations; no full functional parity claim |
| Language profiles | 6/6 + index | All seven adapted reference sections matched their pinned upstream bodies and provenance |

Reproduce planner tests from a checkout of the validated revision:

```sh
node --test plugins/orax/core/router.test.mjs plugins/orax/core/setup.test.mjs
````

Observed test result: 18 tests, 18 passed, 0 failed. All tests are pure planning tests, not actual repository mutations, credential verification, MCP tool calls or storage I/O. Executed file Git blob IDs:

- persistence.mjs: `297e14fffc2bf635c649dec4603541aa93d3f210`
- registry.mjs: `849b8a10dfbc3a83116723abbea7e4e3bad06cf5`
- router.mjs: `69e0bf642d8706ce8c8e90965aa06b37ed9bbd8a`
- router.test.mjs: `99e3e83709d54768312e8af297535b462329ec4d`
- setup.mjs: `249fc900d1b857bc1cac2dd8fea6493043d25bdc`
- setup.test.mjs: `8404c8b5e3b16ee25acb2af7f5a555d806368b6a`

Next Gate E: inspect the existing `services/plugin-mcp` Worker and reuse its applicable transport/build conventions, without repurposing the public release endpoint for private data. Implement ORAX operational tool contracts and fail-closed authorization; start with stateless, narrowly scoped functions, no credentials in code, no arbitrary command relay or storage-provider access without verified delegation. Verify MCP discovery, input validation, authentication/authorization and tenant isolation in the intended host before deployment. Choose the actual OAuth/resource-server architecture using current host/Cloudflare requirements and verified account capabilities. No deployment or live settings change is part of Step 10.

Deferred at owner's request: master page and user-guide cleanup, expansion of three-language examples using the existing Workspace guides. Do not expand or rewrite those guides during the Worker implementation unless needed to avoid inaccurate capability claims. Packaging must retain required bundled references and exclude migration-only baselines and test-only files. Full host ingestion, private storage/fallback tests, live registered Workspace permission checks and independent-client acceptance remain open. No personal checkpoint was saved.

## Step 11 — MCP platform source candidate

See [shared platform and integration](../../docs/MCP-PLATFORM.md). The owner selected one repository for all three products. The first gateway candidate uses the shared library and delegates ORAX release checks to the existing public update service. Only public categorical tools are exposed. Protected authentication interfaces are fail-closed; actual identity provider and private operations are not implemented. Deployment, dependency build and host acceptance remain pending. No changes to existing update Worker or release catalog. Guide expansion remains deferred.

## Step 11 validation — 2026-12-16

| Check | Verified result |
| --- | --- |
| Core | 18 passed |
| Shared gateway and adapters | 12 passed |
| ORAX tool schemas and routes | 5 passed |
| Dependency installation | 203 packages installed |
| Wrangler dry-run | 1685.79 KiB / gzip 311.54 KiB; no bindings |

Tested commit: `614f96009540a1a6459bd987668536739e309e42`. [CI run](https://github.com/Zhivixa/ChatGPT/actions/runs/49865933986) succeeded. No deployment. Local Worker transport smoke and dependency lock capture were added afterwards; check their separate run before claiming acceptance. Actual OAuth, private operations and host connection remain unverified. No change to existing public update Worker, release catalog or packages.

Local smoke at `9232e9058f2a6901cb67d319c2bcb47dc1bfc410` failed before MCP startup: Wrangler 4.105.0 workerd supported through 2026-07-02, older than configured 2026-10-27. [Failed smoke evidence](https://github.com/Zhivixa/ChatGPT/actions/runs/49866267640). ORAX-only Wrangler pin updated to 4.174.0 at `0f860598fff36577b15fe58246cb4135fe69ab52`. [Replacement validation run](https://github.com/Zhivixa/ChatGPT/actions/runs/49866569982). Verify that run and the reviewed lockfile before deployment; do not change the existing update service.

Replacement CI run [49866569982](https://github.com/Zhivixa/ChatGPT/actions/runs/49866569982) passed all stages at `0f860598fff36577b15fe58246cb4135fe69ab52`: 35 unique unit tests, Wrangler 4.174.0 dry-run, local Worker health, MCP tool discovery, capabilities, route and invalid-scope rejection. No remote update-service call or hosted deployment was tested. Public dependency lock captured from that run (117587 compact JSON characters, lockfile v3, 305 package entries, all resolved registry URLs HTTPS with integrity), committed at `2255d14d887ac9e373d4418bdf7ba386680d51f6`. CI changed to npm ci at `5bce660eff0d18dced938e1056863e9e5d936af9`; verify locked validation before test deployment. Production main remains unchanged.

Locked dependency validation [run 49875666428](https://github.com/Zhivixa/ChatGPT/actions/runs/49875666428) succeeded at `5bce660eff0d18dced938e1056863e9e5d936af9`. The public gateway candidate is ready for owner-approved hosted testing; Cloudflare account access, actual deployed hostname, live update bridge, plugin connection and private security gates remain pending. No production merge or release.

## Step 12 — hosted public gateway acceptance — 2026-12-16

| Gate | Verified result |
| --- | --- |
| Cloudflare Workers Builds | Success, pinned source `48440a08b00a9bec591f77ffeef9f542b05244a4` |
| HTTPS / MCP endpoint | `https://orax-mcp.zhivixa.workers.dev/mcp` |
| Public MCP | 3 read-only tools, 6 modules, 12 scope/persistence plans, 6 module routes, negative tests passed |
| Shared release service | Live catalog, equal/newer check and notes passed; ORAX unknown before publication |
| Source connection | `mcp.json` uses verified endpoint, no authentication for public tools |

[Hosted test run](https://github.com/Zhivixa/ChatGPT/actions/runs/49878713345) succeeded. Existing update service source/deployment and release catalog unchanged. Test branch only; no main merge, host installation, private operations, storage writes, migration or retirement. Live positive ORAX update bridge cannot be confirmed until an approved release exists. Next: validate distribution package and verify host connection, identity and skill behavior; establish protected access only where required.

## Step 13 — private candidate package and host save — 2026-12-16

| Gate | Verified result |
| --- | --- |
| Package version | 0.4.0, monotonic update of the existing 0.3.1 private pilot |
| Source revision | `03a9aeb55ed99a1f692e2aebfbfbcfbb796b7acb` |
| ZIP validation | 35 files, 7 skills, 100 local references; source-only migration and tests excluded |
| SHA-256 | `cad702f0449bc4db301d9c668e40285b49c596a92f997fba5143d07db4124523` |
| Package save | Same-identity private update succeeded; previous release retained |
| Read-back | All seven skill files matched source; portable and generated legacy MCP configuration verified |
| Host activation | Pending: existing conversation still exposes prior skill snapshot; new session required for actual tool/skill acceptance |

[Package validation run](https://github.com/Zhivixa/ChatGPT/actions/runs/49879941304). No public catalog entry, production merge, predecessor plugin retirement or personal storage migration. Private account identifiers are intentionally excluded. Next: verify current version in a fresh host session, test the three MCP tools and six module routes, test optional setup with synthetic data and authorized native connectors, and keep explicit save consent and migration gates intact.

## Clean-install acceptance gate

Fresh-chat functional acceptance reported unsuccessful by the owner; exact failures are not yet available. Source promotion to main is for reproducible private clean-install testing, not a certified public release. Retain previous package backups and private storage; avoid irreversible deletion until the replacement is verified. Verify actual host skill and MCP discovery, not just source or endpoint health. The main package workflow produces the candidate ZIP and SHA-256 sidecar. Release catalog, migration and retirement remain gated.
