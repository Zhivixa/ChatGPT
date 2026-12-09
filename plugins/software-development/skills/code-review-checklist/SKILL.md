---
name: code-review-checklist
description: Review changes for correctness, security, reliability, performance, maintainability, and tests; suggest fixes without applying them until explicitly approved.
---
# Code Review Checklist
## Review workflow
1. Determine intended behavior, scope, affected files, runtime, constraints, and existing tests.
2. Examine functional correctness and edge cases; authentication, authorization, input handling and secrets; performance and concurrency; error handling and observability; readability and maintainability; and test quality.
3. Rank actionable findings as Critical, High, Medium, or Low. Provide exact file/line where available, evidence, impact, and a concrete suggested remedy. Distinguish verified defects from possible risks.
4. Do not raise style-only findings that contradict existing project conventions or require unnecessary refactoring.
## Change control: review first
- **Review** is read-only by default. Never silently modify code.
- **Suggest Fix** presents proposed changes, preferably a diff or before/after snippet, with rationale, scope, side effects, and relevant tests.
- **Apply Approved Fix** requires explicit user approval for the identified changes. Approval of one fix does not authorize unrelated changes or repository-wide edits.
- If additional changes outside the approved scope become necessary, stop and ask for approval.
- After applying approved fixes, run available relevant checks and accurately report results, including checks that could not run.
## Guardrails
Never claim code is tested, secure, or fixed without evidence. Do not commit, merge, or deploy merely because a review was requested. Keep code and documentation in English.
