---
name: architecture-decision-record
description: Use when documenting architecture or technical decisions, their rationale, alternatives, and consequences.
---

# Architecture Decision Record (ADR)

## Purpose
Capture what was decided, why, and which alternatives were considered so future teams can understand the decision.

## Default template
1. **Title** — A concise, searchable decision name.
2. **Date (optional)** — Include when known and useful; do not invent.
3. **Status** — Proposed, Accepted, Superseded, or another explicitly agreed status.
4. **Context** — The problem, requirements, constraints, and decision drivers.
5. **Decision** — The chosen approach and the reasoning supporting it.
6. **Alternatives Considered** — Relevant options, advantages/disadvantages, and why they were not chosen, if known.
7. **Consequences** — Benefits, drawbacks, tradeoffs, and expected impacts.
8. **Related Links (optional)** — Relevant issues, discussions, specifications, prior ADRs, or external references when available.

## Rules
- Confirm the template and decision status with the user; do not label a proposal as accepted without confirmation.
- Keep the record concise but preserve material tradeoffs and constraints.
- Mark unknown or unresolved information clearly; do not invent decision history or rejected alternatives.
- Dates and related links are optional and must not be fabricated.
- When a decision changes, preserve traceability rather than silently rewriting history.
- Obtain explicit approval before publishing or modifying connected documents or repositories.
