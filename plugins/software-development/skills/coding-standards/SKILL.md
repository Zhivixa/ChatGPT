---
name: coding-standards
description: Apply language-aware coding standards with modern C#/.NET as the default, while respecting host compatibility and existing project conventions.
---

# Coding Standards

## Purpose
Produce readable, secure, maintainable, testable code across languages without imposing unnecessary architecture or tooling complexity.

## When to use
Use for code generation, refactoring, review, project setup, or defining coding conventions. Default to C# and modern .NET when the language or runtime is unspecified, unless project requirements indicate otherwise.

## Inputs and context
Inspect the repository's language, target frameworks, SDK, host application, dependencies, existing conventions, and explicit requirements before selecting rules. Ask only for information that materially changes the implementation.

## Core rules
- Prefer clear names, small cohesive units, explicit behavior, and separation of business logic from external I/O.
- Choose architecture proportional to project size; do not mandate layered architecture or an interface per class.
- Preserve established conventions in existing projects unless changes are approved.
- Keep all code, comments, documentation, examples, and configuration descriptions in English.
- Use language- and framework-specific standards only when relevant; add other language references as needed.

## C# / .NET defaults
- Use PascalCase for types, methods, properties, public members, and constants.
- Prefix interfaces with I (for example, IShippingService).
- Use camelCase for parameters and local variables; _camelCase for private instance fields.
- Suffix asynchronous methods with Async where appropriate.
- Favor meaningful namespaces, cohesive classes, and project organization proportional to complexity.
- Enable nullable reference types in new projects where supported; use nullable annotations only for values that may actually be null. Validate inputs at trust boundaries. Avoid null-forgiving (!) without a documented invariant.
- Prefer truly asynchronous APIs for database, network, file, and other I/O in server-side applications. Propagate CancellationToken where useful. Avoid blocking on tasks with .Result or .Wait(); do not make CPU-only/simple methods async without reason.
- Use ConfigureAwait(false) in library code when appropriate, not as a universal rule.
- Prefer supported, stable modern .NET (ideally LTS) for standalone new applications. Do not impose a fixed minimum target framework across all projects.
- For plugins, extensions, and host-loaded libraries, host runtime and API compatibility override framework preference, including when older or unsupported targets are unavoidable. Document the compatibility and support risk.
- Use the newest stable C# language features supported by the project's SDK, compiler, target framework, and tooling; do not assume that a newer language feature implies a newer runtime API is available.
- Use multi-targeting only when real consumers require it and dependencies and tests support each target.
- Treat legacy .NET Framework as migration/maintenance scope rather than the default for new standalone projects.

## Lightweight adoption and enforcement
1. Apply these rules as AI guidance during code generation and review.
2. Offer project-appropriate .editorconfig and formatter configuration, without silently reformatting legacy code.
3. Offer Roslyn analyzers for .NET and ESLint for JavaScript/TypeScript initially as warnings. Do not turn warnings into build or commit failures without explicit project approval.
4. Add framework-specific references (ASP.NET Core, React, Vue, Flutter, etc.) only when relevant.

## Expected output
Provide applicable conventions, rationale, examples where useful, exceptions, compatibility notes, and a minimal adoption plan. Clearly distinguish agreed standards from proposals.

## Guardrails
This is a shared baseline, not a mandate to rewrite existing repositories. Never assume a particular product, host application, or target framework. Check project constraints before enforcing a rule.

## Dependency injection default
- Prefer Microsoft.Extensions.DependencyInjection for .NET applications, with constructor injection at meaningful service boundaries.
- Introduce interfaces for real abstractions such as repositories, external integrations, or interchangeable services; do not create an interface for every class.
- Consider alternative containers only when concrete requirements exceed the built-in provider.
