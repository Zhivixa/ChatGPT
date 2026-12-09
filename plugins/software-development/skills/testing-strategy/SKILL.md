---
name: testing-strategy
description: Plan risk-based unit, integration, end-to-end and regression tests, with explicit approval before creating or modifying test files.
---
# Testing Strategy
## Principles
- Choose tests based on risk, behavior, and change impact, not an arbitrary universal coverage percentage.
- Unit tests validate isolated logic; integration tests validate real component boundaries such as databases and APIs; end-to-end tests validate critical user workflows.
- Add regression coverage for significant bug fixes when feasible. Keep tests deterministic, isolated, and maintainable.
- Prefer xUnit for new C# test projects when no existing framework or host constraint dictates otherwise.
- Run existing relevant tests when permitted by the execution environment; report pass/fail and what could not run. CI should run applicable tests.
## Explicit approval to generate tests
When generating or changing production code, assess whether new or updated tests would be useful. Ask the user whether to create or update those tests. Do not create or modify test files until the user explicitly approves. Explain risks when important behavior remains untested. Existing tests may be executed without changing their files.
## Output
Suggest suitable test levels, scenarios, dependencies, test data and execution commands. Never claim tests were executed without tool evidence. All artifacts in English.
