---
name: technical-design-document
description: Use when drafting, reviewing, or updating technical design documents for software, hardware, infrastructure, or system processes.
---

# Technical Design Document

## Purpose
Document a technical design clearly enough for review, implementation, and future maintenance. Adjust detail to the system and audience.

## Default template
1. **Title and Summary** — What is being designed and the main proposal.
2. **Goals and Scope** — Intended outcomes, included areas, and explicit exclusions.
3. **Assumptions and Prerequisites** — Conditions, inputs, permissions, infrastructure, and dependencies assumed available.
4. **Proposed Design** — Components, architecture, data flow, interfaces, alternatives where relevant, and implementation approach. Add diagrams only when they clarify the design.
5. **Security and Operational Considerations** — Security, logging, monitoring, reliability, deployment, and maintainability where relevant.
6. **Risks and Dependencies** — Technical or delivery risks, external systems, constraints, and mitigations when known.
7. **Open Questions** — Unresolved decisions, owners, and next steps when known.

## Rules
- Identify the audience, purpose, source materials, and intended output format.
- Propose the template and confirm it with the user before drafting; customize or omit irrelevant sections with approval.
- Separate verified facts, assumptions, recommendations, and open questions.
- Do not invent architecture details, implementation status, test results, or API behavior.
- Explain tradeoffs proportionately; do not require diagrams for simple designs.
- Obtain explicit approval before publishing, overwriting, or modifying connected documents or repositories.
