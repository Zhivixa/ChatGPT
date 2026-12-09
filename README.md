# ChatGPT

A collection of reusable skills and plugins for ChatGPT, designed for public distribution and independent use.

All contributions must follow the [Public Plugin Development Policy](AGENTS.md). Plugins must be generic and configurable; personal and organization-specific data must remain outside this repository.

## Where to keep project work

Choose the approved system of record for each project or company.

| Work | Where to keep it |
| --- | --- |
| Workflows and instructions for doing the work, including implementation notes, build procedures and runbooks | Document them in the GitHub repository that owns the work. |
| Project and product management documents, including requirements, roadmaps, plans, status reports and decision records about product scope or priorities | Keep them in the approved project documentation system. Link related work items and supporting records. |
| Research | Explore the question in ChatGPT. When the research produces a document, save its conclusions and supporting sources in the owning repository for technical work, or in the approved company documentation system for product and management work. |

When a document serves both audiences, maintain one copy in the location that owns it and link to it from the other. Share the link to the saved document when delivering the result.

## Plugins

- [`plugins/software-development/`](plugins/software-development/) — Software Development plugin (v0.3.0)
- [`plugins/project-management/`](plugins/project-management/) — Project Management plugin (v0.2.0)
- [`plugins/documentation/`](plugins/documentation/) — Documentation plugin (v0.2.0)

- [`plugins/ai-collaboration/`](plugins/ai-collaboration/) — AI Collaboration plugin (v0.4.1) — overview, guided setup, demos, and durable subject checkpoints in user-selected private storage (GitHub, Google Drive, and other supported providers).

Each plugin directory contains its own manifest and bundled skills; older packages may include `.codex-plugin` compatibility configuration. Release status is indicated above. Each plugin has its own changelog.

## Publishing

Changes to this GitHub repository do not automatically update installed ChatGPT plugins. Publish plugin releases separately. Package each plugin directory with `plugin.json` at the archive root.

Never commit credentials, API keys, access tokens, or other secrets.

Keep personal information, private configuration, and organization-specific content outside this source repository.
