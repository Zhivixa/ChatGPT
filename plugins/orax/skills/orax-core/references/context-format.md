# AI-Context layout

Use the following lightweight layout in the verified private context root. Create directories only when needed; Git does not track empty directories. These are logical paths; see [storage providers](storage-providers.md) for cloud document title and ID mapping. A subject has exactly one canonical path; cross-link rather than duplicate.

- `README.md`: navigation and links to active subjects.
- `organizations/<organization>/README.md`: organization-wide context and links.
- `organizations/<organization>/projects/<project>/`: organization-owned projects.
- `projects/<project>/`: independent projects with no owning organization.
- `topics/<topic>/`: thematic research or discussion.
- `general/<subject>/`: general or personal ongoing subjects, only with appropriate consent.

Optional root `AGENTS.md` may point readers to the collaboration rules; no independent agent or executable workflow is required. Plugin source, skills and checkpoint templates belong in the ChatGPT repository, not AI-Context.

## Subject files

`README.md`: purpose, scope and references. `CONTEXT.md`: current canonical working summary. `sessions/YYYY-MM-DD-<unique-slug>.md`: historical checkpoint. Add `DECISIONS.md` only if needed; reference decision IDs from checkpoints rather than maintaining redundant copies.

For title alignment use the canonical human-readable subject heading, not the path slug; optional focus suffixes only at the user's preference. See [collaboration modes](collaboration-modes.md). Pending envelopes are separate from authoritative context; see [storage resilience](storage-resilience.md).

## Storage-independent context

Follow [configuration consistency](configuration-consistency.md). Keep operational provider/root/format and authority rules in private configuration, not subject summaries. Use configured context storage and stable logical references for next actions; preserve historical provider facts and external source links. Correct legacy routing text only with authorized guarded changes; never erase history.

## Synchronization uses existing records

No extra index or binary file is required. On authorized checkpoint saves, keep CONTEXT.md concise and traceable: link completed capabilities, exact implementation paths, test revisions/results, superseded decisions, failed attempts and next actions to their existing historical checkpoints or project-native records. At resume, enumerate and read the full authorized subject checkpoint history under the unified contract. A synchronization report remains in the current conversation unless separately authorized for saving.

## CONTEXT.md template

```markdown
# Subject name
- Status: active / paused / completed
- Updated: YYYY-MM-DD
- Latest checkpoint: [link]
- Owning repository or approved source: [link]

## Objective and scope
## Approved decisions and constraints
## Current verified state and results
## Open questions and blockers
## Next action
## References
```

## Session checkpoint template

```markdown
# Session checkpoint — subject
- Date: YYYY-MM-DD (user local date)
- Subject path:
- Previous checkpoint:
- Status: completed / in progress / blocked

## Session objective
## Discussion and conclusions
## Approved decisions (with rationale)
## Proposals or unverified assumptions
## Work completed and verified results
## Outstanding work and blockers
## Next action and expected result
## References and evidence
```

Use relative links inside AI-Context when supported, otherwise verified document IDs/links, and canonical links for external repositories, documents and commits. Do not include chat links unless actually available. A correction is a new checkpoint or an explicit correction linked to the earlier one; update current context without erasing history.
