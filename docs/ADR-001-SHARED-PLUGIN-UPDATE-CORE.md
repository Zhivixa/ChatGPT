# ADR-001: Shared Plugin Update Management Core

**Status:** Accepted
**Date:** 2026-12-09
**Scope:** All current and future Zhivixa plugins developed in this repository.

## Context

The plugins must remain independently installable and usable across supported hosts without requiring a developer-owned storage account, custom infrastructure on the user's device, or private repository access. They need one consistent release discovery and update-check protocol. Runtime requests from the Worker to GitHub failed in live tests; a verified deployment snapshot resolved that dependency.

## Decision

Adopt **Zhivixa Plugin Services** as the canonical shared update-management core. Use the existing stateless, read-only Remote MCP server on Cloudflare Workers (Free tier while within its limits). New plugins and future approved releases of existing plugins must follow this contract and include the shared MCP integration where supported. Exceptions require explicit approval and documentation. Existing released packages are not retroactively changed. The MCP connection is a standard architectural component, but an optional runtime dependency: core skill workflows must continue without it. Public GitHub retrieval is the update-check fallback.

| Component | Responsibility |
| --- | --- |
| Individual plugin | Skills, user-facing workflow, identity, permissions and local update policy |
| releases.json | Authoritative public release catalog, exact pinned source commits and release notes |
| services/plugin-mcp | Shared update service implementation and deployment validation |
| Cloudflare Workers | Stateless HTTPS MCP hosting and automatic Git-based deployment |
| ChatGPT host | Consent, supported scheduling, installed identity/version discovery and approved installation/update |

Canonical endpoint: https://plugin-services.zhivixa.workers.dev/mcp
Health endpoint: https://plugin-services.zhivixa.workers.dev/health
Source repository: https://github.com/Zhivixa/ChatGPT
Service source: [services/plugin-mcp](../services/plugin-mcp/)

## Shared contract

- get_plugin_catalog: list releases in the verified deployed public catalog, not installed plugins or Marketplace listings.
- check_for_updates(plugin_id, installed_version): compare a supplied stable semantic version with the deployed catalog entry; return version basis, snapshot commit, release commit and notes. Never claim to discover an installed version.
- get_release_notes(plugin_id): return notes for the release verified during deployment.
- Unknown plugin, invalid input or unavailable data must never be interpreted as an available update or proof that a plugin is up to date. A snapshot can lag GitHub; report its basis and check authoritative GitHub when freshness is uncertain. Verify the exact source and identity before applying an update. Do not send personal data to this service.
- Use automatic on-use checks (24-hour throttle where verifiable), optional one shared daily host task after consent (09:00 local time default), and manual checks. No automatic installation. Update the existing identity with explicit approval using supported host actions; preserve settings, permissions and private context. Respect host availability and quota. The MCP server cannot schedule jobs, inspect installed plugins or install updates.

## Release and deployment

1. Keep plugin business logic and skills in its own directory; use the shared MCP contract rather than creating per-plugin services. Package the necessary update guidance with each plugin, so it does not depend on reading a repository-level policy at runtime.
2. Validate the plugin package, version, assets and references. Commit complete source. Add or update the entry in releases.json pointing to the exact release source commit only after validation.
3. Cloudflare Workers Builds watches releases.json and services/plugin-mcp/** (or all paths). During build, validate catalog schema, unique IDs and each pinned manifest against Git; fail the build if verification fails. Bundle the verified snapshot. No runtime GitHub network requests from the Worker.
4. Confirm the automatic deployment succeeded, verify the snapshot commit and expected release version through MCP, and test update/no-update cases. A failed deployment can leave the previous snapshot active; do not advertise it as current without confirmation.
5. Verify each plugin's MCP connection, offline fallback, update consent and same-identity behavior on supported hosts. Marketplace submission and source distribution are distinct; follow applicable review and domain verification requirements.

## Alternatives considered

- Separate MCP per plugin: rejected for unnecessary hosting, duplicated logic and maintenance.
- VM/container-hosted service: unnecessary for the current small stateless public-data workload.
- Runtime GitHub fetch by Worker: tested and failed for both raw and API requests; root cause unconfirmed.
- Skills-only direct GitHub checks: retained as a fallback, not the default shared architecture.
- Automatic installer or user registration service: excluded; user consent and host-native update controls remain mandatory.

## Consequences

One shared service and catalog reduce duplicated implementation, runtime network dependencies and hosting overhead. The Free tier has quotas and is not a guarantee of perpetual free hosting or uptime. Catalog changes require successful redeployment. An outage, old snapshot or unsupported MCP host must degrade gracefully. Public source releases and the Marketplace may have different versions; the service does not imply Marketplace availability.

## Verified baseline and remaining work

On 2026-12-09, Cloudflare deployment, health endpoint, MCP discovery and all four positive functional tests were demonstrated in the Cloudflare AI Playground for service v1.0.2: catalog retrieval, 0.4.1 to 0.5.0 update available, 0.5.0 to 0.5.0 no update, and release notes. Snapshot commit: a95f6710f958abce9b7a2e18905481628b470e7b. AI Collaboration v0.6.0 is now the approved GitHub source release and first Hybrid implementation. OpenAI domain verification and MCP discovery/scan passed; the private same-identity account update was saved and read back. Marketplace review was submitted as reported by the publisher and remains pending approval. Negative cases, reproducible dependency lockfile, independent installation, actual host scheduling and deployment of the updated release catalog remain unverified. Apply the same standard to the other plugins in their next approved releases.

Related: [Release strategy](PLUGIN-RELEASE-STRATEGY.md), [service runbook](../services/plugin-mcp/README.md), [catalog](../releases.json).
