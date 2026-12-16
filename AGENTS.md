# Plugin Development and Distribution Policy

These rules apply to all contributors and AI assistants, every plugin, and all files and release assets in this repository. This public repository is the authoritative development and release-source repository. Treat all plugin packages as public-distribution artifacts regardless of repository visibility. Follow the accepted [Plugin Development, Release and Distribution Strategy](docs/PLUGIN-RELEASE-STRATEGY.md).

## Generic by design

- Build reusable, independently installable plugins for arbitrary users and organizations. Never hard-code user-specific account, owner, organization, company, repository, workspace, project, customer, internal service, host, or resource identifiers. The canonical public publisher name and public release-source locators are permitted provenance exceptions; they are not user configuration.
- Resolve user-specific settings at runtime from the user's explicit configuration or authorized connection. Provide safe setup instructions, validate the target and permissions, and stop rather than guessing a private resource. No developer-owned account or private resource may be required for ordinary use.
- Keep all personal and organization-specific context, preferences, session records, internal documentation, real examples, and configuration outside this repository and its packages. Use synthetic examples, neutral placeholders, and public documentation only. Never copy private conversation content into public source.
- Do not include personal names, email addresses, contact information, internal identifiers, private URLs, customer data, credentials, tokens, secrets, or proprietary company material in source, comments, manifests, metadata, screenshots, tests, documentation, logs, or release assets. Use neutral contributor metadata and privacy-preserving commit identities where supported.
- Use only authorized integrations and least-privilege access; never broaden resource visibility or permissions to make a plugin work.

## Before committing or releasing

- Review the entire change, including hidden files, compatibility manifests, examples, tests, images, configuration, and generated assets, for private data and hard-coded dependencies. Keep generic functionality intact.
- Before public distribution, inspect the packaged files and validate manifests, skill references, configuration setup, and use by an independent user where feasible. Report unverified checks honestly.
- Check Git history, refs, release assets, and other repository surfaces for previously exposed private data before making a repository public. Removing a file from the current branch is not a historical purge. Do not claim complete removal without verification.
- Keep development source and private user configuration separate. Do not publish, share, or change visibility of private resources. Public source does not by itself establish availability in an app's plugin directory; follow the applicable distribution and review process.
- Any exception requires a policy change approved by the repository owner; do not silently bypass these rules.

## Shared update-management architecture (required)

- Follow [ADR-001: Shared Plugin Update Management Core](docs/ADR-001-SHARED-PLUGIN-UPDATE-CORE.md) for every new plugin and future approved release. Use the single shared Zhivixa Plugin Services MCP endpoint (https://plugin-services.zhivixa.workers.dev/mcp) and the authoritative releases.json catalog. Do not create a separate update service per plugin. Exceptions require owner approval.
- Include the shared MCP configuration where the target host supports it and bundle the update workflow instructions in each package. Core skill functionality must remain usable without MCP. Use public GitHub as fallback for release checks; do not require private data, a GitHub connector or user registration for this purpose.
- Use verified build-time catalog snapshots; do not restore runtime GitHub requests in the Worker without an approved architecture change. Confirm catalog-triggered deployments and release freshness before claiming availability. Preserve explicit user consent and same-identity updates. Existing releases are migrated in their next approved release, not silently altered.

## Release and update rules

- Distribute approved, validated plugin releases via this public GitHub repository and its release catalog. Keep private user data separate. Official OpenAI Marketplace distribution is optional for eligible plugins. Public retrieval must not require a GitHub account or connector.
- Use the same plugin identity for compatible updates. Synchronize manifest versions, changelog, release records and exact source commits; distinguish private test releases from reviewed public releases.
- Follow the user-approved update model and official ChatGPT controls. Allow on-use checks, manual checks and one shared daily host-scheduled check with explicit consent. Do not implement autonomous installation, external registration, or promise unsupported install actions. The approved optional shared read-only MCP service may expose public release data only; never require it for core skill workflows or store user data there. Host-controlled updates remain subject to platform behavior.
- Verify the actual publication status before reporting a release as publicly available. Preserve existing user configuration and storage, and obtain consent for migrations or new permissions.

## Mandatory downloadable release packages

- Every plugin approved for distribution must have a complete versioned ZIP under `packages/<plugin-id>/<version>/`, its SHA-256 sidecar and a `packages/index.json` entry. Include hidden manifests, skills, references and original assets, with `plugin.json` at the archive root. Never overwrite different bytes for a published version. Bump the version for source changes; preserve older published packages.
- Prefer downloading the archive over per-file source reconstruction. When host binary retrieval is unavailable, offer browser download and ZIP attachment. Do not distribute unapproved plugins; package creation, Marketplace publication and installation are distinct.

## Shared MCP Gateway Framework

- Keep the reusable gateway library in `shared/mcp-gateway/` in this repository. Follow [MCP platform integration](docs/MCP-PLATFORM.md) for new plugins. Use independent gateway deployments only where operational tools require them; reuse the existing public update service, directly or through a narrowly scoped release-only bridge when host connection limits require it. No separate framework repository or npm publication is required.
- Never expose protected operations until verified authentication, resource-level authorization and tenant isolation are implemented and tested. Public tools must not accept private context. Preserve ADR-001 and existing release approval requirements.
