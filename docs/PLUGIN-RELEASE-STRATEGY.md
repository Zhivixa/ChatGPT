# Plugin Development, Release and Distribution Strategy

**Status:** Accepted  
**Decision date:** 2026-12-09  
**Scope:** All current and future plugins in this repository.

## Decision

Use this private GitHub repository as the authoritative development and release-source repository. Use the official OpenAI Plugin Directory (Marketplace) as the public distribution channel for eligible, approved plugin releases. Users install and update through the supported ChatGPT/OpenAI experience, not by cloning GitHub or downloading source packages from a private repository.

GitHub is the system of record for source, version history, documentation, release preparation, validation and release records. Publishing to GitHub alone is not deployment to the OpenAI Marketplace. Repository visibility remains private unless the owner explicitly approves a separate change.

## Responsibility and boundaries

| Responsibility | System of record or channel |
| --- | --- |
| Development, fixes, tests, internal development documentation | Private GitHub repository |
| Plugin source, manifest, skills and changelog | Individual plugin directory in GitHub |
| Release preparation, package validation, version and source commit | GitHub |
| Submission, review, approval and public availability | Official OpenAI publishing process |
| End-user discovery, installation and updates | Official ChatGPT plugin experience |
| User settings, documents, context and checkpoints | User-selected private storage, separate from development source |

No end user should need a GitHub account merely to install or update a plugin. A plugin's optional functional integrations may require their own accounts and consent. Prefer the existing OpenAI and GitHub developer accounts; comply with any required publisher verification or review. Do not introduce a separate registration service, update server, private-source credentials, custom MCP server or paid subscription merely for distribution.

## Standard release workflow

1. Develop and test the change in the relevant plugin directory. Preserve the existing plugin identity and compatibility unless a deliberately approved breaking change requires otherwise.
2. Bump the semantic version in the portable manifest and synchronize any compatibility manifest. Update the per-plugin changelog and documentation. Separate development versions from verified released versions.
3. Commit the candidate source to GitHub. Record the exact source commit and plugin version. Prepare one plugin ZIP with its manifest at the package root; exclude repository history, unrelated plugins, private developer files, credentials and user data. Validate JSON, skill metadata, reference paths and intended package contents. Record a checksum where available.
4. Test the candidate using the supported private development or test distribution path. Check core workflows, permission handling, language, onboarding and compatibility on relevant account tiers and devices. Document tests not performed; do not claim Free-plan or mobile support based only on a paid desktop test.
5. After authorized release approval, submit the package through the official OpenAI publishing process using the existing listing/identity where supported. Follow required review and publisher verification. Do not create a new listing for each update or claim publication solely because a private package update succeeded.
6. Record the release outcome in GitHub: plugin name, version, exact source commit, package checksum if available, channel (private test or public), submission/publication status, verified listing URL or release identifier if available, release notes and outstanding limitations. Do not record private account identifiers or secrets in distributable files.
7. Verify the approved version and official user-facing listing when accessible. If a step fails, record the actual state and do not advertise an unavailable version.

Use the official OpenAI submission and update procedures applicable at release time. Private test deployment, submitted, approved and publicly listed are distinct states. Automation of packaging or verification may be added later; do not assume a supported automated Marketplace submission API.

## User-approved updates

The desired user experience is a short, localized notice showing the currently verified version, newer publicly available version and meaningful changes, with an option to update now or later. The update action opens the verified official listing or native host control. Only initiate an update at the user's request or confirmation. Do not simulate a working install button, promise that a skill can install its own update, or claim a one-click update where the host does not provide one.

Do not implement background monitoring, automatic self-updating, access to private GitHub for end users, or a parallel update service. Use official listing/version information when accessible; if not, explain the limitation and direct the user to the official listing. Host-managed updates are subject to OpenAI's behavior and cannot be guaranteed to require manual approval. Do not uninstall/reinstall automatically or broaden integration permissions.

Updates must preserve user data and settings wherever supported. If a migration or new permission is necessary, explain it and obtain explicit authorization before acting. Verify persistence and compatibility before claiming preservation. Recover from a failed release using the previous known-good source, and follow official release rules for any rollback or corrective version.

## Privacy and packaging

Private repository visibility does not relax the generic-by-design policy. Treat all distributable packages as potentially inspectable. Never bundle user-specific configuration, personal identifiers, private URLs, credentials, customer information or proprietary project content. Keep the existing privacy policy in [AGENTS.md](../AGENTS.md). The owner must separately authorize changes to repository visibility or plugin audience.

## Alternatives considered

- Public GitHub as distribution and update server: rejected as unnecessary for direct official publication; exposes development history and may create a parallel update mechanism.
- Separate registration/update service: rejected unless a future independently approved functional requirement justifies it.
- Private GitHub plus official Marketplace: accepted; separates development ownership from distribution, while relying on OpenAI's eligibility, review and host update capabilities.

## Official references

- [OpenAI plugin submission and publishing](https://developers.openai.com/plugins/deploy/submission)
- [OpenAI plugin directory](https://chatgpt.com/plugins)

This document establishes the release policy, not evidence that a particular plugin is publicly listed. Public publication and end-user update behavior must be verified for each release.
