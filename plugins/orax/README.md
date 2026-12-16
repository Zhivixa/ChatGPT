# ORAX — Modular AI Collaboration Assistant

**Development candidate only.** ORAX is a new independent plugin identity, developed in Zhivixa/ChatGPT. It is intended to supersede AI Collaboration and the standalone All-in-One Workspace AI Assistant only after verified migration and explicit retirement approval. All-in-One Workspace itself remains a separate product.

## User Guide

[Open the ORAX User Guide](docs/README.md) for short conversational examples in English, Spanish and Persian. Each module has its own page; All-in-One Workspace has separate user and administrator sections. The guides label current source status and planned capabilities.

- **Invoke ORAX once per chat, not in every message.** In a new chat, select or mention `@ORAX` in your first message. Then continue naturally without repeating `@ORAX` on each follow-up; ORAX's collaboration workflow remains the default for relevant work in that conversation when ChatGPT keeps the plugin available. If the host does not retain plugin availability, select ORAX again.

  **Example:** Start a new chat with `@ORAX Help me plan my project.` Then simply write `What should we do first?` and later `Save a checkpoint for this project.` You do not need to repeat the plugin name for each follow-up. In another new chat, select or mention ORAX again if needed.

## Architecture

AI Collaboration is the common Core. Unified Context & Continuity combines conversation and project continuity into one default workflow for relevant work. External Personal Context Persistence is optional, recommended for richer durable recovery, portability and personal knowledge; it is never required for authorized project-native work. Shared services govern subject resolution, source authority, identity, privacy, consent, conflict detection, routing and verified outcomes.

Independent, composable domain modules: All-in-One Workspace, Project Management, Software Development, Infrastructure & IT, Research & Analysis, Documentation. Shared skills are defined once and reused. Workspace membership is not required for independent projects; registered Workspace operations retain their existing organization policy and native authorization gates.

ORAX 0.5.0 is a skills-only candidate. Native host tools and manual fallbacks remain available; no dedicated MCP, Cloudflare Worker, gateway or runtime framework is required. Manual updates use the original publisher GitHub catalog and pinned source, with explicit user consent and Plugin Creator access. No background activity, host-wide activation or execution is guaranteed.

## Source and migration

- AI Collaboration 0.8.2: source commit 8224193b0bbeff16d199925520ea76d7b22493f9 in this repository. Preserve private configured storage, provider-neutral context, explicit opt-in storage onboarding, legacy Default/On-Demand preferences, authorized checkpoint and deferred recovery behavior.
- All-in-One Workspace: source commit b193b65ee34441acf3da68f886052c56dcc6972b in Zhivixa/All-in-One-Workspace. Adopt its organization-bound loader, standalone project continuity, shared engineering skills and stack profiles without bypassing permissions.
- The 0.5.0 private acceptance candidate targets the existing ORAX pilot identity; preserve previous releases and avoid duplicate installations.
- Existing public release catalogs, packages, predecessor identities and deployed shared services remain unchanged; ORAX gateway and framework development are deferred.

See [architecture and migration gates](https://github.com/Zhivixa/ChatGPT/blob/main/plugins/orax/ARCHITECTURE.md). All seven skills and references remain active; actual cross-platform installation and functional acceptance must precede release. Historical framework code, gateway and migration baseline are not packaged.
