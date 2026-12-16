# Language and framework profiles

Conditional profiles reused from the [pinned Workspace source](https://github.com/Zhivixa/All-in-One-Workspace/tree/b193b65ee34441acf3da68f886052c56dcc6972b/plugins/aio-workspace-assistant/references/software-profiles/). Use the [common engineering scope and authority](engineering-guidance.md); registered projects use their own pinned approved policy. No global default or installed toolchain is implied.

## index

Profiles are conditional references, not a global language default, an extra module or an installed toolchain. Read the actual repository and its approved conventions first. Select all applicable profiles for mixed-stack projects; preserve interoperability contracts. When starting new work, prefer the organization's explicitly approved choices where they fit the requirements; otherwise present appropriate alternatives. .NET/C#, Python and JavaScript/TypeScript web development are first-class supported guidance, not an exclusive list. Other stacks (Java, Go, Rust, C/C++, PHP, Ruby, mobile or embedded toolchains) follow the same common skills, existing conventions and authoritative ecosystem references.

| Profile | Apply when |
| --- | --- |
| [C# / modern .NET](#dotnet) | .NET applications, services, libraries, ASP.NET Core |
| [Python](#python) | Python services, scripting, automation, data or tooling |
| [JavaScript / TypeScript](#javascript-typescript) | JS/TS shared language and package management |
| [Node.js](#nodejs) | Node server, CLI, build or automation runtime |
| [React / Next.js](#react-nextjs) | React UI, Next.js applications |
| [Other stacks](#other-stacks) | Any other language or platform |

Do not select a framework, convert a project, upgrade a runtime, add a dependency or change the build/deployment architecture merely because a profile exists. Check the actual supported toolchain and official documentation when version-specific facts matter. Example tools are options, not mandates. Follow the common engineering scope gate, native authorization and test approval rules. No profile installs or grants access to any tool.


Source blob: `4b5f0eb5a0f7389e6dbaa6c8ef99bb6348fa1844`.

## dotnet

Discover global.json, solution and project files, TargetFramework(s), package references, Directory.Build.props/targets, analyzers, host and supported SDK. Keep actual C# language/runtime compatibility; do not infer runtime APIs from language syntax. For a new standalone application, propose a supported stable LTS if suitable. Preserve host targets and existing contracts; use the legacy maintenance skill only for applicable .NET Framework projects.

Prefer established naming (PascalCase public types/members, I-prefixed interfaces, camelCase locals/parameters, repository convention for fields), nullable annotations where supported, meaningful abstractions, constructor injection and Microsoft.Extensions.DependencyInjection where appropriate. Use real async I/O, CancellationToken, disposal and appropriate ConfigureAwait in libraries; avoid sync-over-async or unnecessary async. Use ASP.NET Core and Kestrel/container deployment only when compatible with the project's requirements. XML/SOAP compatibility is a separate contract test, not guaranteed by framework choice.

Use validated options, appsettings and environment overrides where appropriate; never expose production secrets. ILogger/structured providers such as Serilog are options. Use repository-approved data access (e.g. EF Core, Dapper, native drivers) and parameterized queries. Reuse existing formatters/analyzers, testing frameworks (xUnit, NUnit, MSTest) and commands. Verify actual SDK, restore, build, test and publish steps; dotnet test/build success does not certify deployment. Do not assume Windows is necessary for modern cross-platform workloads; verify OS-specific APIs and legacy builds separately.

Reference: https://learn.microsoft.com/dotnet/


Source blob: `01dc41fc0101948ee6bb02c0f08f332b5f9a67d7`.

## python

Inspect pyproject.toml, supported Python versions, lockfiles/requirements, package manager, virtual environment, project layout and existing lint/test scripts. Preserve the environment and dependency tool (pip, uv, Poetry or other approved tools). Do not globally install packages or choose a web framework without a reason.

Follow existing style and PEP 8 as appropriate; use clear modules, type hints where valuable, explicit interfaces/contracts and context managers for resources. Choose sync or async based on actual workload and library support; avoid blocking an event loop. Validate at trust boundaries and use appropriate exceptions and structured logging without exposing data. Prefer standard library where sufficient; use pinned/locked dependencies when the project supports them. Validate config and environment settings; choose frameworks such as FastAPI, Django or Flask only according to requirements. Use parameterized data access or the approved ORM.

Use the existing formatter/linter/type-checker (e.g. Ruff, Black, mypy, Pyright), and unittest/pytest as applicable. Assess unit, integration, regression and end-to-end coverage. Run the repository's real checks in its compatible environment; distinguish lint, type check, test, build/package and runtime result. Do not claim execution without evidence. Do not add test files without approved scope.

References: https://docs.python.org/3/ ; https://peps.python.org/pep-0008/


Source blob: `ff5ea746a1d56d0fe01202c85c5fadb3fa31041b`.

## javascript-typescript

Inspect package.json, package manager and lockfile, engines, tsconfig, module format (ESM/CommonJS), build/test scripts, lint/format rules and actual execution targets (browser, Node, other runtime). Preserve package manager and version compatibility. Use JS or TS as declared; TypeScript may be proposed for a new project where static typing is useful, not forced on existing JavaScript.

Prefer clear interfaces, small functions/modules, meaningful types and strict settings where adopted. Avoid unnecessary any/unsafe assertions; runtime input validation is still required. Handle promises, errors, cancellation and resource lifecycle; don't block the event loop. Do not expose server-side secrets or sensitive payloads in client code. Use appropriate escaping, dependency review, secure package handling and explicit configuration.

Use existing npm/pnpm/yarn scripts, frozen/locked installation appropriate to the manager, and the configured ESLint/Prettier or alternatives. Use the configured type checker, test framework (e.g. Vitest, Jest, node:test) and browser tests as applicable. A transpile/bundle step alone is not type checking or runtime verification. Avoid unapproved dependency installs, lockfile churn and mass formatting.

References: https://developer.mozilla.org/docs/Web/JavaScript ; https://www.typescriptlang.org/docs/


Source blob: `9a841fdf79bb608571f631eddfbd3b39a964d751`.

## nodejs

Apply the JavaScript/TypeScript profile plus the runtime-specific constraints. Identify supported Node version, version manager, package manager, package entry points, ESM/CommonJS, runtime flags, native extensions and actual deployment environment. Prefer a supported LTS for new services when compatible, but preserve pinned existing runtime and approved upgrade policy.

Use nonblocking I/O, bounded concurrency, streams where appropriate, cancellation and graceful shutdown. Do not use CPU-heavy synchronous work on the event loop without justification. Validate request/config schemas, handle async errors at service boundaries, use structured logs and safe process/connection lifecycle. Express, Fastify, NestJS and other frameworks are alternatives, not requirements. Keep secrets server-side, validate environment variables and use least-privilege identities.

Use the actual package scripts for install, lint, type-check, build, test, package or deployment. Check native dependency compatibility and container/OS constraints. Verify the real runtime, artifact and test outcomes; no permanent runner or specific hosting vendor is required.

Reference: https://nodejs.org/docs/latest/api/


Source blob: `6628f4adf60945d8c08c3968cc3d5eda7e2197e8`.

## react-nextjs

Apply the JavaScript/TypeScript profile; use Node.js guidance where the project uses that runtime. Inspect package versions, project structure, React/Next configuration, router (App or Pages if Next.js), rendering model, server/client boundaries, runtime target and existing component conventions. Do not impose Next.js on React or migrate routing/rendering without approval.

Prefer cohesive reusable components, accessible semantic UI, explicit props/state, predictable data flow and appropriate hooks. Preserve existing state management, styling and data-fetching conventions. Avoid effects for derived state and premature memoization; measure render and bundle impact. Validate loading, error, empty and interaction states. Check keyboard and screen-reader usability where relevant.

For Next.js, preserve the actual framework's server/client boundaries, caching/revalidation, data-fetching and route behavior; check documentation for the installed version. Treat public client environment variables and serialized props as public; never place secrets or server-only authorization logic in client bundles. Enforce authorization server-side. Evaluate SSR/SSG/client rendering, hydration and deployment tradeoffs based on actual requirements, not default hosting assumptions.

Use configured lint, type checks, unit/component tests (e.g. Testing Library), browser/end-to-end tests (e.g. Playwright) and the repository build command. Verify production build and relevant rendering/runtime behavior separately; do not claim deployment or cross-browser acceptance without evidence.

References: https://react.dev/ ; https://nextjs.org/docs


Source blob: `8e5694c59bd387129ca8bfe172c8e5c3f517b17c`.

## other-stacks

The Assistant is not limited to listed profiles. Detect the actual language, compiler/interpreter, framework, package manager, build system, target OS/architecture, host ABI, existing conventions and test tools. Use project files and authoritative ecosystem documentation. Apply the common coding, architecture, security, data, performance, configuration, logging and delivery principles in the idiom of that ecosystem. Avoid mechanically imposing C#, Python or JS conventions.

For new projects, compare suitable stacks against functional requirements, compatibility, licensing, deployment, performance, support lifecycle and team skills; record the approved choice. For polyglot projects, verify each affected target and inter-service contract. For embedded/mobile/native/host-loaded applications, verify specialized toolchains and hardware/SDK constraints. When no compatible execution environment or tool exists, supply a reproducible plan and mark the build or test unverified; do not imply universal execution support.


Source blob: `57516cacd0f4247d9911eef9ca39cdcf4ad8c70c`.
