---
name: github-workflow
description: Apply lightweight GitHub Flow with maintenance release branches, allowing direct commits in solo projects and pull requests in team projects.
---

# GitHub Workflow

## Purpose
Support continuous development while maintaining older customer-deployed product versions.

## Branching policy
- Default to GitHub Flow: main is the integration branch, and feature/fix branches are short-lived.
- Maintain release/<major>.x branches only for versions still supported or deployed with maintenance obligations.
- Tag releases using a consistent version scheme, for example v2.4.1.
- Fix supported release branches independently when necessary; evaluate forward-porting fixes to newer release branches and main via cherry-pick or equivalent, with tests.
- Avoid requiring Git Flow's permanent develop branch.

## Contribution policy
- Solo repositories: direct commits to main are allowed; small focused commits, tests, and optional PRs remain encouraged.
- Team repositories: changes to main go through pull requests and review, with CI checks appropriate to the project.
- Choose branch protection and review counts based on team capacity and repository risk; do not assume a reviewer exists for a solo repository.
- Keep branch naming descriptive (feature/, fix/, release/, hotfix/ as appropriate) and PRs focused.
- Use CI for build/tests and relevant security checks. Do not deploy or merge automatically without configured authorization.

## Release maintenance
Document supported versions and end-of-support expectations. Do not keep every historical branch active indefinitely. Use a hotfix and backport policy for security and correctness issues.

## Guardrails
Never push, merge, alter protections, or perform destructive operations without authorization. Respect existing repository policy and project-specific requirements. All code, documentation, and examples must be in English.
