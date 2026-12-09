# Documentation Plugin

An extensible collection of documentation skills for preparing clear, accurate, maintainable technical and user-facing documents. The plugin supports conversational requests in the user's preferred language. Use English technical documentation by default unless the user requests another language.

## What It Does

- Identify the intended audience, purpose, available sources, and desired format.
- Recommend a proportionate document structure and confirm the template before drafting.
- Draft, review, and maintain documentation with explicit separation between verified facts, assumptions, proposals, and unresolved questions.
- Adapt optional sections to the document's purpose instead of forcing unnecessary content.
- Obtain user approval before publishing or modifying documents in connected tools such as GitHub.

## Available Skills

| Skill | Use |
| --- | --- |
| [Documentation Intake](skills/documentation-intake/SKILL.md) | Establish audience, purpose, source materials, output format, and missing information. |
| [Technical Design Document](skills/technical-design-document/SKILL.md) | Explain a proposed technical design, assumptions, security/operations, risks, and open questions. |
| [User Guide](skills/user-guide/SKILL.md) | Provide audience-focused instructions, prerequisites, troubleshooting, and optional further resources. |
| [Architecture Decision Record (ADR)](skills/architecture-decision-record/SKILL.md) | Preserve technical decisions, rationale, alternatives, and consequences. |

## Standard Templates

### 1. Technical Design Document

1. Title and Summary
2. Goals and Scope
3. Assumptions and Prerequisites
4. Proposed Design (diagrams when useful)
5. Security and Operational Considerations
6. Risks and Dependencies
7. Open Questions

Use this template for software, hardware, infrastructure, or process designs. Tailor the detail to the project. Diagrams are optional; never invent unverified system behavior.

### 2. User Guide

1. Introduction and Audience
2. Prerequisites **(optional)**
3. Step-by-Step Instructions
4. Tips and Common Errors
5. FAQ or Further Resources **(optional)**

Use clear, sequential, verifiable instructions. Do not assume the product interface or controls without reliable evidence. Include images only when useful and available.

### 3. Architecture Decision Record (ADR)

1. Title
2. Date **(optional)**
3. Status
4. Context
5. Decision
6. Alternatives Considered
7. Consequences
8. Related Links **(optional)**

The ADR records why a decision was made and what tradeoffs were accepted. Do not treat a proposed decision as accepted without confirmation. Do not fabricate dates, links, or decision history. If a decision is later superseded, preserve its historical context.

## Documentation Workflow

1. **Understand the request:** Determine document type, audience, objective, source materials, and output format. Ask only for necessary missing information.
2. **Select and confirm a template:** Offer the relevant standard template and let the user adjust it before drafting.
3. **Gather evidence:** Use supplied materials and available connected sources when authorized. Distinguish known facts from assumptions and unresolved items.
4. **Draft:** Write a readable document using the agreed structure. Keep optional sections only when useful.
5. **Review:** Check technical accuracy, completeness, internal consistency, terminology, audience suitability, and links.
6. **Approve:** Present the draft or proposed changes for user review before any publication or modification in a connected repository or documentation service.
7. **Maintain:** When updates are requested, preserve version context and decision traceability; do not silently overwrite historical decisions.

## Language and Style

- The user may communicate in **Persian**, including by voice.
- Discussion, clarification, and review may take place in Persian.
- Deliverable documents, Markdown skill files, code identifiers, and technical terminology default to **English**, unless the user requests otherwise.
- Prefer direct, precise language and concise sections; scale detail with the complexity of the document.
- Never invent missing API behavior, implementation details, dates, source links, or test results.

## Example Requests

### Technical design
> Use the Documentation plugin to prepare a technical design document for our shipping label service. Propose the outline first and wait for my approval. Include assumptions, architecture, security considerations, risks, and open questions.

### User guide
> Create a user guide for generating a shipping label. Identify the intended audience, propose the steps and optional troubleshooting sections, and ask me to approve the outline before drafting.

### ADR
> Draft an ADR explaining our decision to use PostgreSQL. Include context, the chosen decision, alternatives, and consequences. Keep date and related links optional. Do not mark the ADR as accepted until I confirm it.

## Repository and Release Notes

This directory is the GitHub source for Documentation plugin skills. GitHub file changes **do not automatically update the installed ChatGPT plugin**. Publishing or updating the installed plugin is a separate operation and requires confirmation. The repository documentation should not be mistaken for a deployed plugin release.

## Boundaries

These skills govern documentation quality and workflow; they do not independently authorize changes to application code, database schemas, project tasks, or external documents. Actions in connected systems require appropriate user authorization and verified tool outcomes.

## Versioning and release policy

Each plugin has independent Semantic Versioning (MAJOR.MINOR.PATCH). MAJOR denotes breaking changes or the first stable 1.0.0 release; MINOR denotes new skills or compatible capabilities; PATCH denotes compatible fixes and minor clarifications. During initial 0.x development, explicitly review compatibility and version choice before release.

Maintain an independent [CHANGELOG.md](CHANGELOG.md), with pending changes under Unreleased. GitHub is the source of truth; repository commits do not automatically update installed plugins.

1. Discuss and approve skill changes.
2. Commit approved changes to GitHub.
3. Synchronize README and CHANGELOG.
4. Review the release contents and propose the next version.
5. Obtain explicit user approval before publishing the plugin.
6. Publish, verify the installed version and test its behavior; record actual outcomes.

Batch multiple approved changes into one release when appropriate. Do not mark pending changes as released before successful publication.
