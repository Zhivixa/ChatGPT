# Plugin Development, Release and Distribution Strategy

**Status:** Accepted — 2026-12-09. Supersedes the Marketplace-first decision for skills-only plugins.

## Distribution
This public GitHub repository is the authoritative source and release catalog for reusable Zhivixa plugins. Users may ask ChatGPT to find, download, validate and create a private copy of a released plugin using Plugin Creator, if available. No GitHub account, GitHub connector, API key, custom MCP or public OpenAI Marketplace listing is required for public source retrieval. Account/device eligibility and actual installation and update capabilities must be verified. Do not claim universal or one-click installation. The official Marketplace remains optional for eligible future plugins.

Installation prompt: Find the latest verified release of AI Collaboration in https://github.com/Zhivixa/ChatGPT using releases.json and Plugin Creator. Create and install it if not already installed; if installed, verify its version and keep or update the same plugin identity with my approval. Never downgrade or create a duplicate.

## Release procedure
- Keep plugins generic and keep private context and configuration outside this repository. The canonical public publisher name and release-source URL are approved provenance exceptions, not user-specific settings.
- Bump and synchronize manifest versions, update changelogs and documentation, validate all files including assets and hidden manifests, and commit the complete source. Build a complete versioned single-plugin ZIP with the manifest at its root for every approved distributed plugin. Store it under `packages/<plugin-id>/<version>/` with a SHA-256 sidecar and entry in `packages/index.json`. Never overwrite different bytes for a published version.
- Publish releases.json only for complete validated source, pointing to the exact source commit. Record limitations and distinguish source release from verified independent installation. Do not advertise unavailable or incomplete releases.
- Before public distribution, check for private data in source, history, metadata, refs and assets. Do not claim historic data was purged without verification.

## Update protocol
Automatic on-use checks are enabled by default (24-hour throttling only when a reliable prior timestamp is available; otherwise once per conversation). Offer one shared daily scheduled task at first setup, with one-time explicit consent, default 09:00 local time, only when host scheduling is supported. Manual checks are always available on request. No background service in a skill, no external updater that installs changes, no silent installation. The shared stateless read-only MCP service is the standard update-management core for every new plugin and future approved release, with optional runtime use and direct public GitHub retrieval as fallback. Follow [ADR-001](ADR-001-SHARED-PLUGIN-UPDATE-CORE.md). Verify the exact deployed snapshot and host behavior before attaching to any release. Verify public catalog, pinned manifest, installed version and identity; show release notes and ask before updating the existing owned plugin. Preserve data, permissions and configuration, and verify the saved release. Never create a duplicate to update. If capabilities are missing, report the limitation and offer manual guidance. Use no private context data for update checks. See the AI Collaboration update guide for the reference implementation.

## Status
AI Collaboration 0.6.0 is the approved GitHub source release and first Hybrid implementation of the shared MCP core. The same-identity private account update was saved and its manifest and MCP configuration read back. OpenAI MCP discovery, scan and domain verification passed; Marketplace review was submitted as reported by the publisher, not approved. Independent anonymous installation, scheduled execution and host runtime behavior remain subject to verification. Service v1.0.2 passed live positive functional tests on 2026-12-09; verify the new catalog deployment after each release. Other plugins adopt the shared core in their next approved releases.

## Downloadable packages

Prefer the [package index](../packages/index.json) and [download directory](../packages/README.md). Validate the ZIP, including original assets and hidden manifests. If direct retrieval is unsupported, download and attach the ZIP manually. Packaging does not change runtime features or establish installation status.

## Mandatory release consistency gate

Before updating main, validate the complete immutable versioned archive, numeric stable SemVer, both manifests, running-version reference, changelog, exact pinned source, sidecar and package index. Publish the source and catalog/package changes as one guarded fast-forward so no incomplete catalog becomes visible. Retain older packages. Workers Builds rechecks the package index, digest, archive bytes and pinned source before bundling its snapshot; include `releases.json`, `packages/**` and `services/plugin-mcp/**` in build watch paths. Do not claim that the MCP snapshot or account installation is current until separately verified. Never downgrade based on a stale service snapshot.
