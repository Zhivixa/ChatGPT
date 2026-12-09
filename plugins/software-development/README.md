# Software Development Plugin — Standards and Skills

This directory contains the source-of-truth documentation for the Software Development skills maintained in this repository. The GitHub files are not automatically synchronized to the installed ChatGPT plugin. Publishing or updating that plugin is a separate, explicitly approved operation.

## Working principles
- Use English for code, comments, examples, and documentation.
- Default to C# and modern supported .NET where appropriate, while respecting existing host/framework constraints.
- Prefer clear, clean, object-oriented code, SOLID principles, practical modular boundaries, and proportionate complexity.
- Preserve approved existing project conventions; avoid blanket refactors and speculative abstractions.
- Separate proposals, user-approved changes, and verified execution results. Never report a test, deployment, or fix as completed without evidence.
- Do not silently commit, merge, deploy, change architecture, generate test files, or apply review fixes without the relevant authorization.

## Skills and agreed operating policies

### [Coding Standards](skills/coding-standards/SKILL.md)
Defines naming conventions, nullable reference types, true async I/O, CancellationToken use, compatibility-driven .NET targeting, and lightweight tooling. Prefer the built-in Microsoft.Extensions.DependencyInjection container and constructor injection at meaningful boundaries. Do not generate an interface per class.

### [Legacy .NET Framework Maintenance](skills/legacy-dotnet-framework-maintenance/SKILL.md)
Edit, update, and compile existing .NET Framework 4.x applications using their declared target and compatible build tools. For a shared project, verify each affected target. Report the actual build and test outcomes.

### [Code Review Checklist](skills/code-review-checklist/SKILL.md)
Review correctness, security, performance, exception handling, maintainability and tests. Rank actionable findings Critical, High, Medium or Low, with location, evidence, impact and proposed fix. Default to read-only review. Show suggested diffs before asking for explicit approval to apply a specific fix. Reconfirm any newly discovered out-of-scope edits.

### [Testing Strategy](skills/testing-strategy/SKILL.md)
Use unit, integration, end-to-end and regression tests based on risk and behavior. xUnit is a preferred default for new C# test projects. Do not impose one coverage threshold on every project. When new or changed tests would help, ask the user first; only create or modify test files after approval. Existing tests may be run and reported without editing them.

### [Architecture & Design Principles](skills/architecture-design-principles/SKILL.md)
Apply SOLID, object-oriented principles, clean code, loose coupling and suitable layers. Start with simple modular architecture; adopt heavier patterns only when justified. Present architecture alternatives, module responsibilities, dependencies and tradeoffs first. Implement a new or substantially changed architecture only after explicit approval.

### [Performance & Scalability](skills/performance-scalability/SKILL.md)
Measure before optimizing. Evaluate async I/O, memory, query plans, N+1 queries, caching, concurrency and future horizontal scale. For meaningful algorithmic optimizations, compare a readable standard implementation against an optimized version, including complexity, maintainability and verified benchmarks where available. Let the user select before replacing the standard algorithm.

### [Configuration & Environment Management](skills/configuration-environment-management/SKILL.md)
Externalize operational settings likely to change between environments or independently of releases; retain true code constants in source. Use .NET configuration providers and validated Options when appropriate, with secure secret handling. Optional business reference data such as postal rates can use JSON or a database when needed, potentially with effective dates and version history. Do not externalize all constants by default.

### [Logging & Error Handling](skills/logging-error-handling/SKILL.md)
Use ILogger<T> in .NET with Serilog as a preferred logging provider where suitable. Configure sinks and filters separately; log structured, non-sensitive events with correlation IDs. Centralize unexpected exception handling and avoid duplicate logs. Retry only safe transient failures, with bounded configurable backoff, timeouts and cancellation.

### [Security Basics](skills/security-basics/SKILL.md)
Use risk-based Basic, Standard and High profiles. Cover secrets, validation, parameterized SQL, least privilege, authentication/authorization, secure defaults, dependency review, logging and additional high-risk controls. The default application profile is Standard; scale controls to actual exposure and sensitivity.

### [GitHub Workflow](skills/github-workflow/SKILL.md)
Use GitHub Flow and supported release maintenance branches such as release/<major>.x when required. Solo projects may commit directly to main; team projects use PR review and CI checks. Backport fixes to maintained release branches when appropriate.

### [Database Design Guidelines](skills/database-design-guidelines/SKILL.md)
Default to hybrid relational/non-relational modeling with project-specific engine selection. Use singular snake_case tables, snake_case fields, id primary keys, entity_id foreign keys, and UUID v7 for main entities (integer reference keys permitted). Require created_at and updated_at for main mutable entities; store event timestamps in UTC. Enforce integrity, default to NOT NULL and no cascade delete, and design indexes from actual workloads. Define embedding, referencing, validation and sources of truth. Version migrations in GitHub, test before production, and plan recovery for high-risk changes. Evaluate least privilege, availability, scalability, backup and monitoring per project. Document structural changes with an ADR and obtain approval before implementation or production migration; use proportionate documentation.

### [Software Development Intake](skills/software-development-intake/SKILL.md)
Clarify task scope, repository, framework, dependencies, intended deliverable and missing decisions before implementing. Ask only questions that materially affect correctness or authorization.

## Approval gates at a glance
| Activity | Default behavior |
| --- | --- |
| Code review | Report findings without changing files |
| Review fixes | Show proposed diff; apply only approved changes |
| Test generation/modification | Ask first, create only after approval |
| Architecture creation/redesign | Present design and tradeoffs; implement only after approval |
| Significant algorithm optimization | Compare standard and optimized variants; user selects |
| Existing test execution | Run when available; report actual results |
| Plugin publication | Separate explicit approval required |

## Build, review, and release from ChatGPT

Each application repository owns its build and deployment workflows under `.github/workflows/`. The Software Development plugin supplies review and maintenance instructions. GitHub Actions runs the commands on a runner with the project's tools. Keep the exact commands, required tools, environments and recovery steps in the application repository. Link the product's ClickUp task or release note to the pull request, Actions run or GitHub Release as needed.

### First-time setup for an application

1. Identify the repository (`owner/repo`), base branch and solution or project if the repository has several. For a private repository, grant the GitHub connection access to that repository. Read access is enough to investigate. Saving approved changes requires access to write a branch and open a pull request. Configuring workflows may also require permission to write workflow files. An administrator can enable Actions or grant missing permissions.
2. Inspect existing workflows, build scripts, project files, dependencies and tests. Record the build configuration and platform, supported targets, restore sources, command and expected artifacts. Reuse the repository's working build procedure. Where an existing CI run or compatible runner is available, establish the baseline before changing code.
3. Propose the CI workflow as a diff. After the maintainer approves it, put it on a branch and open a pull request. Configure CI to restore, compile, run applicable existing tests and retain the build output and test results. A pull request trigger provides automatic verification. An optional manual trigger lets a maintainer request a baseline build for a selected branch once that workflow exists on the default branch.
4. Match the runner to the project. SDK-style projects use the appropriate .NET SDK and their declared targets. For a shared library targeting `net462` and `net9.0`, verify both target builds when shared code changes. For classic ASP.NET/ASMX, check the required Windows MSBuild, Web Application targets and exact .NET Framework reference assemblies. A project targeting Framework 4.0 may require a dedicated Windows VM with Visual Studio 2019 or earlier. Use a hosted runner when its installed tools meet the requirements. Use a separate self-hosted build VM when older tools or private dependencies require it. Keep build jobs isolated from production credentials and deployment access.
5. Add delivery after identifying the destination. For a library, the deliverable may be a NuGet package. For an IIS service, identify the staging and production sites, the deployment identity and network route, the health check and the previous package used for rollback. Configure credentials in the appropriate secret store. Keep secret values out of chat and source control.

### Runner costs and private IIS access

**Hosted compute.** As of December 2, 2026, a private repository uses its owner's shared monthly compute allowance. GitHub Free includes USD 12 per billing cycle, Pro and Team include USD 18, and Enterprise Cloud includes USD 300. A standard two-core x64 Windows runner costs USD 0.010 per minute and a standard two-core x64 Linux runner costs USD 0.006. GitHub rounds each job up to a whole minute, including failed jobs. For example, 100 ten-minute Windows jobs use USD 10 of the allowance. With no other eligible usage, 150 such jobs on Free use USD 15, leaving USD 3 of billable compute. Check the owner's billing settings for the remaining allowance, a payment method and a stop-usage budget. Artifact retention and storage have separate allowances. Public repositories on standard hosted runners and self-hosted runner compute are free. [Billing rules](https://docs.github.com/en/billing/concepts/product-billing/github-actions) · [Runner rates](https://docs.github.com/en/billing/reference/actions-runner-pricing) · [Execution limits](https://docs.github.com/en/actions/reference/limits)

**Private Windows build VM.** Register a Windows self-hosted runner from the repository or organization's Actions runner settings. Run the registration commands on the VM and select the Windows service option. The runner initiates HTTPS connections to GitHub on port 443. Install the SDKs, MSBuild workloads and targeting packs the solution actually uses. A label such as `windows-build` lets a job select this machine. Have CI publish the commit, target-specific test results and build artifact to the workflow run. The downloadable release package can be attached to the release tag. The VM owner pays for the host and applicable licensing. An independent CI controller such as Jenkins is also possible. With that option, configure a separate trigger and a way for authorized clients to read job results and retrieve release artifacts. [GitHub runner setup](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners) · [Connectivity](https://docs.github.com/en/actions/reference/runners/self-hosted-runners) · [Artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts) · [Jenkins Pipeline](https://www.jenkins.io/doc/book/pipeline/)

**Deploying to IIS.** Use a trusted deployment job or service with a private network route to the IIS site. Keep the build runner isolated from production credentials and restrict who can modify or run the deployment workflow. For Web Deploy, configure the handler and Web Management Service on IIS, grant a separate deployment identity rights to the intended site, validate the TLS certificate, and limit the endpoint to authorized deployment hosts. The default port is TCP 8172. For ASP.NET Core, check that the IIS hosting components required by the application are installed.

| Supply in the task or runbook | Configure through a protected channel |
| --- | --- |
| Repository and solution, release tag, staging or production, IIS site and application path, non-sensitive health-check path, and required handling for configuration and uploaded files | Private management endpoint if sensitive, deployment identity, password or private key, and any application secrets |
| Example variable names are `IIS_SITE`, `IIS_APP`, `DEPLOY_ENDPOINT` and `HEALTHCHECK_URL`. | Store credential values as environment secrets when supported or in a secret store available only to the deployment service. Share only their names in chat. |

For an environment without the required protection features on its GitHub plan, a separately restricted deployment repository or service can own production access. Validate with staging first. For production, promote the verified artifact by version and commit, record the health check and retain the previous known-good package and environment-specific configuration. [Microsoft IIS publishing](https://learn.microsoft.com/en-us/iis/install/installing-publishing-technologies/installing-and-configuring-web-deploy-on-iis-80-or-later) · [IIS delegation](https://learn.microsoft.com/en-us/aspnet/web-forms/overview/deployment/configuring-server-environments-for-web-deployment/configuring-a-web-server-for-web-deploy-publishing-web-deploy-handler) · [GitHub secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) · [Deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)

### A change requested in chat

1. The maintainer gives the repository, branch, desired behavior and any known failing run or symptom. The assistant inspects the code or failure log, explains the cause when established and shows the proposed diff in chat.
2. Once the maintainer approves applying and building that diff, the assistant commits it on a working branch and opens a pull request. CI builds the proposed change. If the new result requires materially different edits, show the next diff for review.
3. Report the commit, targets built, test outcomes, artifact and Actions run link. If a check could not run, identify the missing prerequisite. Merge and release follow the maintainer's separate instruction or the repository's agreed policy.

### Versions and deployment

Use the repository's existing versioning convention. For a project that uses Semantic Versioning, a compatible fix can move from `1.4.2` to `1.4.3` and a compatible feature to `1.5.0`. A release workflow can create the matching Git tag and GitHub Release at the intended commit, with release notes and downloadable packages. Give that job the repository permissions it needs.

For a deployable service, build the release package from the exact release commit and record the commit, version and artifact identity. Deploy that package to staging, run a service-level health check, then promote the same package to production on release authorization. Keep the previous version available for rollback. Check which deployment protection rules are available on the repository's GitHub plan. A manual workflow dispatch can serve as an explicit operator action where appropriate. A GitHub Release makes the package available. Deployment to IIS happens in the job that delivers the package and verifies the running service.

References include [GitHub Actions for .NET](https://docs.github.com/en/actions/tutorials/build-and-test-code/net), [manual workflow runs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow), [deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases), and [.NET Framework build prerequisites](https://learn.microsoft.com/en-us/dotnet/framework/install/guide-for-developers).

## Maintenance
Update the relevant SKILL.md whenever a standard is approved or revised, and keep this README aligned. These instructions describe agreed defaults, not permission to override repository-specific constraints or user instructions. New skills may be added incrementally. The Database Design Guidelines define approved defaults; review project-specific exceptions with the user.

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
