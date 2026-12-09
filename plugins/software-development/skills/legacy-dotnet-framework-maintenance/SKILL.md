---
name: legacy-dotnet-framework-maintenance
description: Edit, fix, update, and compile existing .NET Framework 4.x projects on their declared targets, including 4.0, 4.6, 4.6.2, and 4.8. Use for classic solutions, SDK-style Framework targets, and the Framework side of mixed solutions.
---

# Legacy .NET Framework Maintenance

## Identify the build to preserve

1. Locate the requested project, its solution or build script, and the CI job or documented command used to build it. Read solution configuration and platform mappings, project references, and conditional or imported MSBuild properties. Check `Directory.Build.props`, `Directory.Build.targets` and `global.json` when present.
2. Resolve the effective target for each affected project and configuration. Classic projects generally use `TargetFrameworkVersion` (e.g. `v4.6.2`) and sometimes `TargetFrameworkProfile` (e.g. `Client`). SDK-style projects use `TargetFramework` or `TargetFrameworks` (e.g. `net462;net9.0`). The installed runtime, assembly version, and target recorded in `packages.config` do not establish the project's target. Use MSBuild evaluation when a property is ambiguous.
3. Identify the compiler/language version, dependency format, project type and required workloads. Reuse the repository's build environment. Where practical, build the unmodified project once to identify existing failures.

## Make the requested change

- Keep the target, profile, language version, project format, architecture, and dependency-management style. Use APIs and syntax supported by the actual compiler and reference assemblies. Keep new standalone modern .NET projects on the existing development workflow.
- Limit edits to the affected behavior. Preserve public APIs, serialization, configuration and host contracts unless the request changes them. For an ASMX service, for example, check the method signature, SOAP action and XML contract when changing its implementation.
- For a requested dependency update, verify target compatibility and review affected transitive references, copy-local behavior and binding redirects. Preserve signing settings and explicit project file items where the build relies on them.
- Use shared code that compiles for every affected target. Follow the repository's existing conditional code patterns where implementations differ. Treat retargeting, conversion to SDK style and migration to modern .NET as separate changes that require an explicit request.

## Compile and check the result

Run the existing restore and build commands in an available compatible environment. Select the solution configuration and platform that actually include the affected project. If the repository has no documented commands, use the applicable pattern below and substitute its actual paths and configuration.

| Project evidence | Build approach |
| --- | --- |
| Classic solution using `packages.config` | Restore with `nuget restore Legacy.sln` and the repository's NuGet configuration, then run `MSBuild.exe Legacy.sln /t:Build /p:Configuration=Release` in a compatible Visual Studio Developer Command Prompt. For mixed package formats use the repository's combined restore or compatible MSBuild (16.5+) with `/restore /p:RestorePackagesConfig=true`. |
| Classic solution using PackageReference | Use compatible Visual Studio MSBuild with `MSBuild.exe Legacy.sln /restore /t:Build /p:Configuration=Release`. Classic web projects may require the Web Build Tools workload for their imported targets. |
| SDK-style project with supported SDK tasks | Use the pinned SDK and reference assemblies, e.g. `dotnet build Shared.csproj -c Release -f net462` for that declared target. Also build the other affected targets when editing shared code. |
| .NET Framework 4.0 project | Use its compatible older Windows toolchain. Microsoft documents Visual Studio 2019 or earlier for 4.0 through 4.5.1. Preserve a declared Client Profile and verify its reference assemblies are available. |

- For missing reference assemblies (MSB3644), identify the exact target/profile and matching targeting pack or repository-provided reference assemblies. Installing a newer runtime alone does not supply the required build references. For a missing imported target (MSB4019), identify the missing workload, package or repository import from the actual path.
- Run relevant existing tests with a compatible runner. Confirm the affected project was included in the build and, when applicable, identify the DLL or EXE output. A successful compilation and a successful host-level runtime test are distinct results.
- Report the target, build command, outcome, and tests actually run. If the toolchain is missing locally, use an already authorized compatible runner when available. Otherwise report the prerequisite and exact command to reproduce the build. Mark compilation as unverified until a build completes.

Microsoft references: [Framework targeting and Visual Studio compatibility](https://learn.microsoft.com/dotnet/framework/install/guide-for-developers), [NuGet restore with MSBuild](https://learn.microsoft.com/nuget/reference/msbuild-targets), [MSB3644](https://learn.microsoft.com/visualstudio/msbuild/errors/msb3644).
