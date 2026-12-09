---
name: database-design-guidelines
description: Plan and review hybrid, relational, and non-relational data models, naming, integrity, indexing, migrations, security, availability, and documentation.
---
# Database Design Guidelines

## Discovery and architecture
- Default to a hybrid relational and non-relational modeling approach; choose the actual mix and engine based on project requirements, not a mandatory multi-engine deployment.
- Understand entities, reference data, access patterns, read/write volume, consistency, retention, multi-tenancy, reporting, recovery objectives and topology. Separate confirmed requirements from proposals.
- Use relational tables for important joins, constraints, transactions and shared reference data; use document/JSON storage where nested aggregates and access patterns justify it.
- Evaluate SQL Server, PostgreSQL, MongoDB, Marten or other technologies as appropriate. Distinguish Marten capabilities from native PostgreSQL features.
- Before structural changes, prepare a concise ADR with alternatives, tradeoffs and risks; obtain explicit approval before implementation, migrations or GitHub changes.

## Naming and identifiers
- Default to snake_case for database names of tables and fields; use singular table names (customer_order). Keep C# PascalCase naming independent through mapping.
- Default primary key name: id. Foreign keys use the referenced entity name plus _id (customer_id); use descriptive role names where needed. Composite keys are allowed when justified.
- Default to UUID v7 for main entities; INT or BIGINT is permitted for reference tables. Treat identifier types as defaults, not inflexible requirements.

## Common fields and integrity
- Require created_at and updated_at for main mutable entities. Store event timestamps in UTC; convert to local time in the application.
- Optional fields as needed: created_by, updated_by, deleted_at, deleted_by, version (optimistic concurrency).
- Define relational foreign keys where feasible, enforce business uniqueness in the database, and default to NOT NULL unless business semantics justify optionality.
- Disable cascade delete by default; enable only when justified and explicitly approved. Define transaction boundaries, ownership and concurrency strategy.
- For non-relational data, enforce integrity through appropriate database capabilities and application logic.

## Document and hybrid modeling
- Embed dependent information commonly read together; consider aggregate size and lifecycle.
- Reference shared or independent data, including countries, states, ZIP codes and services.
- Define schema validation even for flexible documents.
- Duplicate data only for a documented reason, such as performance or historical snapshots; define the source of truth and synchronization responsibilities.
- For mutable business reference data such as rates, consider effective dates, versioning and auditability. Distinguish business reference data, application configuration and true code constants; do not mandate database-backed configuration.

## Indexing and performance
- Ensure primary keys have unique indexes or equivalent native enforcement. Index foreign keys where joins or searches justify it.
- Design composite and document indexes from actual query patterns and field order.
- Evaluate execution plans, realistic workloads, N+1 access, pagination, storage and write costs before adding indexes. Periodically review redundant or unused indexes.
- Prefer parameterized SQL, including Dapper and EF Core paths; test transaction boundaries.

## Migration
- Keep versioned structural migrations in GitHub for relational and non-relational systems; choose tooling per project.
- Test migrations in development or staging before production. Prefer backward-compatible changes; plan backfills, data validation and schema evolution.
- For high-risk changes, require a valid backup and rollback or forward recovery plan.
- Never execute a production migration without explicit user approval.

## Security, availability and operations
- Apply least privilege and appropriate security controls.
- Evaluate replication, failover, vertical and horizontal scalability according to project needs. Do not mandate active/standby, active/active or sharding; present alternatives and obtain approval.
- Distinguish replication, read replicas, failover and sharding; assess split-brain, replication lag, cross-site latency and recovery objectives. Do not assume an ORM provides high availability.
- Define backup, retention and tested recovery policies. Monitor query performance, resources, errors and replication health.

## Documentation and approval
- Use English artifacts and the Documentation plugin's agreed templates.
- Document the data model (including diagrams or table/collection definitions where useful), data dictionary, architecture decisions, migration history and operational guide proportionately to project complexity. Small projects need not produce every separate document.
- Include representative queries, indexing and measurable assumptions when useful.
- Present proposed changes and obtain explicit approval before modifying connected repositories or implementing structural changes. Preserve approved project-specific conventions and document exceptions.
