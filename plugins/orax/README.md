# ORAX — Modular AI Collaboration Assistant

**Development candidate only.** ORAX is a new independent plugin identity, developed in Zhivixa/ChatGPT. It is intended to supersede AI Collaboration and the standalone All-in-One Workspace AI Assistant only after verified migration and explicit retirement approval. All-in-One Workspace itself remains a separate product.

## User Guide

[Open the ORAX User Guide](docs/README.md) for short conversational examples in English, Spanish and Persian. Each module has its own page; All-in-One Workspace has separate user and administrator sections. The guides label current source status and planned capabilities.

## Architecture

AI Collaboration is the common Core. Unified Context & Continuity combines conversation and project continuity into one default workflow for relevant work. External Personal Context Persistence is optional, recommended for richer durable recovery, portability and personal knowledge; it is never required for authorized project-native work. Shared services govern subject resolution, source authority, identity, privacy, consent, conflict detection, routing and verified outcomes.

Independent, composable domain modules: All-in-One Workspace, Project Management, Software Development, Infrastructure & IT, Research & Analysis, Documentation. Shared skills are defined once and reused. Workspace membership is not required for independent projects; registered Workspace operations retain their existing organization policy and native authorization gates.

MCP is a transport and integration boundary, not the source of truth. Preserve the existing shared public release-only MCP under ADR-001. A private operational MCP capability is a distinct authenticated trust boundary; no private context is sent to the public service. The [public ORAX gateway](https://orax-mcp.zhivixa.workers.dev/health) is deployed for testing on Cloudflare Workers. Its verified public MCP endpoint is declared in [mcp.json](mcp.json). Private operational capabilities remain subject to separate security review and approval. Host-native connectors and manual fallback remain available. No background activity, host-wide activation, or execution capability is guaranteed by installing a skill.

## Source and migration

- AI Collaboration 0.8.2: source commit 8224193b0bbeff16d199925520ea76d7b22493f9 in this repository. Preserve private configured storage, provider-neutral context, explicit opt-in storage onboarding, legacy Default/On-Demand preferences, authorized checkpoint and deferred recovery behavior.
- All-in-One Workspace: source commit b193b65ee34441acf3da68f886052c56dcc6972b in Zhivixa/All-in-One-Workspace. Adopt its organization-bound loader, standalone project continuity, shared engineering skills and stack profiles without bypassing permissions.
- The 0.4.0 private acceptance candidate targets the existing ORAX pilot identity; preserve previous releases and avoid duplicate installations.
- Existing release catalogs, packages, installed identities and the shared update Worker remain unchanged. The new ORAX public test Worker is deployed independently.

See the [source architecture and migration gates](https://github.com/Zhivixa/ChatGPT/blob/feature/orax-unified-mcp-core/plugins/orax/ARCHITECTURE.md). The current branch contains an initial manifest, Unified Continuity Core, six independent domain entry skills, adapted engineering and project guidance, the organization-bound Workspace loader and pure routing/persistence/setup planning. Public hosted MCP routing acceptance passed; host-level skill workflows and authenticated operational MCP remain pending. It is not a production MCP or a fully verified migration. The development-only migration baseline must not be packaged. See architecture for verified source tests and pending live acceptance. Do not publish, migrate or install a replacement until approved package and host checks pass.
