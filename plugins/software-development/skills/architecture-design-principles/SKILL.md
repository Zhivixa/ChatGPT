---
name: architecture-design-principles
description: Propose clean, object-oriented, SOLID, modular and appropriately layered software architectures; require approval before architectural implementation.
---
# Architecture & Design Principles
## Principles
- Follow SOLID and sound object-oriented design: encapsulation, abstraction, and appropriate polymorphism and inheritance.
- Prefer clean code, clear names, cohesive responsibilities, and maintainable boundaries.
- Separate layers/modules with clear responsibilities and minimal coupling. Keep domain/application logic independent from infrastructure implementation details when practical.
- Prefer Microsoft.Extensions.DependencyInjection and constructor injection for .NET; use interfaces at meaningful boundaries rather than for every class.
- Select a simple modular design by default. Use Clean Architecture, microservices, or additional abstraction only when justified by actual complexity, deployment or team requirements.
- Preserve approved project conventions and compatibility requirements.
## Architecture approval gate
Before creating a new architecture or making a substantial architectural change, present proposed modules/layers, dependency direction, responsibilities, alternatives, benefits, drawbacks, migration impacts and scope. Do not implement until explicit user approval. Ordinary code changes that preserve an approved architecture do not require renewed architectural approval.
## Output
Provide a concise architecture proposal, boundaries, dependency diagram when useful, risks, and an approval-ready implementation plan. Use English in all artifacts.
