# Reusable engineering and delivery guidance

Source: [All-in-One Workspace skills at the pinned approved source revision](https://github.com/Zhivixa/All-in-One-Workspace/tree/b193b65ee34441acf3da68f886052c56dcc6972b/plugins/aio-workspace-assistant/skills). Eighteen skill bodies adapted into one reusable reference; the old per-skill Workspace-only gate is replaced by the following common gate. The original source remains unchanged.

## Common scope and authority

Read [Unified Continuity](unified-continuity.md) and [module routing](module-routing.md). Resolve exact subject, authorized repository/system, actual toolchain and scope. Standalone work needs no Workspace registration or protected organization config; existing project conventions and native permissions govern. For registered Workspace, defer to the [organization-bound loader](../../orax-workspace/SKILL.md), including its current approved skill index, dependencies, policy and fixed native operations; this reference never substitutes for the installed approved revision. Missing or ambiguous registration is not a standalone bypass. No skill grants access, creates a runner or executes a command. Respect approvals, least privilege, scope, branch/review protections and actual validation evidence. Use the relevant language profile only when appropriate. Report unsupported operations, never invent execution. Keep project documentation in its established language.

## software-engineering

Associate the change with a canonical authorized work item (where applicable) and repository. Read relevant source, tests, conventions and current commit. Propose architecture changes before implementation. Use supported branch/commit/PR tools with user authorization, avoid unrelated files and direct default-branch writes except the explicitly authorized operational-solo exception defined by Source Control. Link exact commit, review and test evidence; do not claim compilation without a verified result. Route pipeline changes to CI/CD Management when enabled.

### Stack selection
Inspect the actual project first. Follow the [coding standards](#coding-standards) and [language profiles](software-profiles.md). Use the applicable specialist skills for configuration, data, logging, performance, security and legacy compatibility. A project or organization can prefer modern .NET, Python or web stacks, but no language, runtime, operating system or vendor is a mandatory global default. Do not impose a new stack on an existing repository. Native tool availability, authorization and applicable module gates remain mandatory.

Source blob: `721361e297ea0a5aa33afb1dcdce0a686f35fd70`.

## software-architecture

Capture context, requirements, alternatives, decisions, consequences and risks. Favor cohesive modules and language-appropriate design boundaries. Obtain explicit approval for substantial changes before editing architecture. Keep ADRs in the approved project location; no implementation implied by a design.

### Engineering principles
Apply SOLID and sound object-oriented design when appropriate to the language; also respect functional, procedural and component-based idioms. Prefer cohesive modules, explicit boundaries, dependency direction and meaningful abstractions. Keep business rules independent from infrastructure where practical. Use constructor injection or the ecosystem's appropriate composition mechanism without an interface for every class. Choose a simple modular design by default; Clean Architecture, microservices and additional layering require justified complexity. Present alternatives, migration impact and tradeoffs; obtain approval before architectural implementation. Select stack by approved requirements, not a fixed platform.

Source blob: `03c3ba9101266ac2d58be8b532462bcc6fddba77`.

## code-review

Inspect actual diff, base/head SHA, scope, correctness, security, tests and compatibility. Identify severity with file/line evidence. Do not approve or merge your own changes automatically, invent passing checks or override native review requirements.

### Review first
Review is read-only by default. Inspect intended behavior, affected runtime, functional edges, authorization, input handling, secrets, reliability/concurrency, performance, observability, maintainability and tests. Rank actionable findings Critical/High/Medium/Low with exact file/line evidence, impact, remedy and verified vs possible risk. Respect established conventions. Suggest a focused diff and verification plan; apply only explicitly approved fixes, not unrelated refactors. Run available relevant checks and distinguish failures from unavailable checks. Never commit, merge, deploy or approve merely because review was requested. Use application-security and relevant language profile for the domain.

Source blob: `f324be53ff93e927f90e002f38c729ff6f1877de`.

## cicd-management

Read the target repository's existing workflow, exact source revision, runner settings and SDK/toolchain. In registered Workspace, CI/CD uses its dedicated build runner; never route source builds to an administrative Automation runner. For standalone projects verify the actual runner and isolation policy. Only approved trusted workloads may use persistent runners; use hosted isolation for untrusted PRs. Plan edits on a reviewed branch. Trigger an existing workflow only through an actually available authorized native route; never create a privileged free-form relay. Inspect the matching run/job/commit, conclusion and artifacts before claiming Build or Test succeeded. No secret values, arbitrary deployment or implicit retries. For registered Workspace operations, use its approved owner route only.

Source blob: `7ea06a432617b3f196b6989aa869fc86548fd398`.

## release-management

Distinguish release planning Issues from actual native releases. Require approved version, immutable source/tag, passing applicable tests, change notes and authorized publisher. Use a verified native release route if available; otherwise provide exact manual instructions. Do not publish, deploy, sign or close tasks based on guessed evidence.

Source blob: `07f4086ef9aec9fd57b2c408d307e45a48cc86ee`.

## source-control

Resolve the authorized repository, Issue, current base/head and existing branch. Read the diff before editing; normally use a dedicated branch and small commits, preserve unrelated changes and never force-push, rewrite history or bypass review. Link the issue and immutable SHA, report PR and checks separately. Native merge requires explicit authorization and required checks; no credential collection or arbitrary execution.

### Repository contribution and maintenance policy
Default to lightweight GitHub Flow with short-lived feature/fix branches and reviewed PRs. Keep release/<major>.x only for maintained versions; record support lifecycle and use version tags. Review hotfix/backport/forward-port needs, with tests for each target. Do not mandate permanent develop branches. For an operational solo repository only, a direct default-branch commit is an exception requiring explicit approved repository policy, current user authorization, native permissions, scoped changes and applicable checks. Never apply that exception to system/config/Assistant repositories or override required reviews/protections. Team repositories use PRs and configured checks. No force push, protection changes or automatic merge/deploy.

Source blob: `76864b0c38687c4c755ddc09abc0e8bdbba31976`.

## testing-verification

Select the applicable domain; for registered Workspace execution the organization-approved module must be enabled. Define acceptance criteria, inputs, environment, expected result and actual evidence. For software, use exact commit, tests and CI job; for hardware, record design revision, measurement conditions, instruments and tolerances; for production, record lot/revision and inspection evidence. Distinguish planned, executed, passed, failed and unknown. Never mark a task Done based only on a test plan or a queued run.

### Software testing strategy
Select risk-based unit, integration, end-to-end and regression tests; avoid arbitrary universal coverage targets. Preserve actual framework, isolation and deterministic fixtures. Prefer regression coverage for significant fixes. Use approved stack tools, not a universal test framework. Existing relevant tests may be executed within authorized scope. Creating/modifying test files requires explicit approval (a request expressly including those tests is sufficient); do not silently expand scope. Include scenarios, dependencies, fixtures, commands, exact revision and actual outcomes. Explain important untested behavior. For stack-specific examples see [language profiles](software-profiles.md).

Source blob: `0c6b1d79935722e282e9416434d7310bb611c272`.

## dependency-maintenance

Read actual dependency manifests and lockfiles. Verify supported versions, security advisories, licensing and compatibility from authoritative sources when available. Propose bounded updates with tests and rollback; do not update unrelated packages or claim current vulnerabilities without evidence. Use the authorized PR route, never install untrusted scripts on administrative runners.

Source blob: `939ca9165de27c57127a8bc3b7c5098f90d8d3e5`.

## requirements-traceability

Capture uniquely identifiable requirements and acceptance criteria in canonical authorized work items or approved documentation. Link product, project, work item, design revision, PR/commit, verification and release as applicable. Track gaps, dependencies and change impact; never duplicate the canonical issue for reporting. Do not claim complete traceability when links or evidence are missing.

Source blob: `dd68d7f075e05cfaac0589aea44a2273fc1b3e88`.

## incident-management

Select the applicable domain and authorized records. Record impact, severity, timeline, affected assets and safe diagnostic evidence; redact credentials and customer data. Separate mitigation, recovery and root-cause analysis. Request approval before disruptive action, verify service recovery with actual evidence, and create linked corrective tasks. No invented monitoring data or direct server access.

Source blob: `7217e4e6357d671e47ff6aa81e03e495db54ae5e`.

## coding-standards

Discover the existing language, SDK/compiler/runtime, framework, host requirements, manifests, lockfiles, lint/format settings and repository instructions before selecting conventions. For new projects compare reasonable stacks against requirements, compatibility, deployment, maintenance and team skills; no global language default. An organization or project may explicitly prefer a stack, but existing targets and approved requirements prevail. Use [language and framework profiles](software-profiles.md) only when relevant.

Prefer readable names, small cohesive units, explicit contracts, input validation, clear ownership/lifetimes and separation of business logic from I/O. Use appropriate types, cancellation, resource cleanup and async I/O where useful. Avoid unnecessary abstractions, overengineering and indiscriminate async conversion. Preserve established conventions; propose rather than silently enforce new lint rules, formatters, analyzers or warning-as-error policies. Do not rewrite unrelated legacy code. Use supported stable toolchains for new work, pin compatible versions and preserve host compatibility for plugins and extensions. For an unfamiliar language, inspect the actual project and official documentation; do not translate .NET conventions mechanically to another ecosystem.

Source blob: `84e7fce0cc0b86584f11223f773804daf6c46cd2`.

## configuration-environment-management

Separate changeable operational settings (endpoints, timeouts, limits, logging, retry policies) from real algorithmic constants. Define precedence, typed/schema validation, safe defaults, restart/reload behavior and environment-specific overrides. Keep secrets in approved secret stores or injection; never commit or expose production values, including frontend build-time/public variables. Treat mutable business reference data separately: use appropriate files, database or services, effective dates/versioning and audit history only as needed. Keep deployment configuration portable where practical. Use the stack-specific profile for examples; do not impose a particular config library or storage engine. Propose significant architecture changes for approval before implementing.

Source blob: `8a347d3c6ae437f8667a5436669e13d09491dc3c`.

## database-design-guidelines

Discover entities, invariants, access patterns, transactions, volumes, tenancy, reporting, consistency, retention, recovery objectives and topology. Compare appropriate relational, document, hybrid or other models; no mandated engine or multi-engine deployment. Use constraints and transaction boundaries where supported, clear aggregate ownership, schema validation, documented source of truth and duplication only for a reason.

Adopt existing naming and identifier policy. If none exists, propose conventions (for example snake_case, singular names, id and foreign-key suffixes, UUID v7 for distributed entities or integer IDs for reference tables) and explain tradeoffs rather than enforcing them. Use UTC timestamps, creation/update metadata and concurrency/version fields where justified. Enforce uniqueness and referential integrity, minimize nullable values when semantics allow, avoid implicit cascade deletion unless reviewed. Parameterize queries in every language and verify authorization boundaries.

Derive indexes from actual queries, execution plans and realistic workloads. Review N+1, pagination, write amplification and storage costs. Version migrations, test staging/backfills and compatibility, assess backup and rollback/forward recovery; explicit approval before production migrations or destructive changes. Compare replication, failover, sharding, caching and recovery tradeoffs with evidence; ORM/ODM is not HA. Document the schema, data dictionary, ADR, migrations and recovery proportionately. For language-specific data access use the relevant profile. Structural changes require approved design and execution scope.

Source blob: `221c07e6bcc90fd8a6ef98b9bf399c808c119086`.

## legacy-dotnet-framework-maintenance

This is an on-demand compatibility skill, not a default for new software. Inspect solution/platform mapping, effective target/profile, imports, compiler/language version, package format, signing and host requirements. Classic projects use TargetFrameworkVersion/Profile; SDK projects use TargetFramework(s); evaluate MSBuild properties when ambiguous. Installed runtime is not proof of targeting support. Reuse documented build environment; preserve target, project format, architecture and package style unless a separate approved migration is requested. Preserve API, serialization, ASMX SOAP actions, WSDL/XML and host contracts; validate all affected targets.

For classic packages.config restore with compatible NuGet/MSBuild and use the actual Windows Visual Studio/MSBuild workloads and reference assemblies. For PackageReference use compatible restore/build; for supported SDK-style Framework targets use the pinned SDK and declared framework. Old targets such as 4.0 may need VS 2019-era tooling or earlier; .NET 2.0/3.x require separate compatibility verification and are not certified by this skill. Missing references (MSB3644) and imported targets (MSB4019) require matching packs/workloads, not a newer runtime alone. Check official compatibility documentation when toolchain facts matter. Use a compatible authorized hosted or self-hosted Windows environment only when necessary; do not require a permanent Windows VM. Compile/test with actual commands and report output, target, artifacts and missing prerequisites. Compilation and runtime compatibility are different. Modernization or retargeting requires explicit approval and contract tests.

References: https://learn.microsoft.com/dotnet/framework/install/guide-for-developers ; https://learn.microsoft.com/nuget/reference/msbuild-targets .

Source blob: `f575f4d62c038b91860888a51aa77eef794dc377`.

## logging-error-handling

Use the stack's approved logging abstractions and structured fields: operation, component, correlation/trace ID and non-sensitive context. Configure sinks, levels, filters, retention and access; avoid logging secrets, personal data or sensitive payloads. Do not let optional remote sinks unnecessarily disrupt processing. Separate expected validation/business failures from unexpected faults; handle at the appropriate boundary, avoid duplicate logs, sanitized client errors and silent exception swallowing. Preserve internal diagnostic context securely.

Retry only identified transient failures on idempotent or explicitly protected operations. Bound attempts, delay, elapsed time and cancellation; backoff/jitter where appropriate, no blind replay of partial writes. Externalize retry/timeout settings with validated defaults and fail-fast conditions. Use ecosystem-appropriate logging, tracing and error handling (see language profiles); no mandatory provider or retry library. Distinguish logs from verified incident resolution.

Source blob: `85c70f25b26f05195409e325e1a61aaf3303a03d`.

## performance-scalability

Establish a representative baseline, workload, latency/throughput, memory, CPU, I/O and correctness constraints. Profile where possible. Compare clear standard and optimized alternatives with time/space complexity, maintainability, risk, concurrency, cancellation, resource lifetimes and real benchmark evidence. Distinguish measured results, theoretical estimates and unknowns. Review query plans, N+1, caching consistency, contention, network calls and frontend bundle/render cost when applicable. Prefer simpler solutions without demonstrated benefit; do not introduce distributed caches, sharding, workers or microservices prematurely. Obtain approval for substantial optimization or architecture changes; use repeatable benchmarks and report regressions and limitations. Never fabricate improvement percentages.

Source blob: `46d1cba960598a1b583e0d85a339612a9872c77b`.

## application-security

Separate application risk profiles from Workspace Standard/Enhanced secret modes. Basic for low-risk utilities/libraries, Standard for typical applications/services, High for sensitive/high-impact exposure; select by threat model, not language. Basic: validate inputs, parameterize queries, encode outputs, least privilege, TLS with certificate verification, supported dependencies, no secrets in source/logs. Standard adds server-side authentication/authorization for each protected operation, safe sessions/tokens, appropriate CSRF/cookies, dependency/secret scanning when available, secure configuration validation, protected diagnostics and short-lived CI credentials where supported. High adds explicit threat modeling, trust-boundary review, sensitive data flows, audit trails, abuse/rate controls, key lifecycle, monitoring/response and proportionate independent testing.

Review frontend/server trust boundaries: public browser configuration must not contain secrets, authorization cannot rely on UI, and server-only code/credentials must not enter client bundles. Review supply-chain pinning, lockfiles, untrusted PR isolation and artifact provenance. Do not weaken essential checks via feature flags. Document exceptions and risks; revoke/rotate exposed secrets through authorized routes, not merely remove history. No certification by checklist; security changes, scans and remediation require native access and approved scope. Use stack-specific references where relevant.

Source blob: `593162dec49c3e1d559b7dbc5ada3989bb452bae`.

## change-management

Bind the change to a canonical authorized work item (where applicable), scope, current baseline, owner, affected systems and acceptance evidence. Document alternatives, risk, maintenance impact and rollback plan. Require explicit approval before high-impact changes; execute only using the approved domain skill and native route. Preserve history, record actual results and verify rollback independently; a change plan is not deployment.

Source blob: `ef30b17df64da6a8ad1859a69dc49ff4aa044be8`.
