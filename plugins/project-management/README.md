# Project Management Plugin

A skills-based project management assistant for planning, coordinating, tracking, and reporting on software, hardware, manufacturing, and mixed-discipline projects. It supports human-led decisions and optional execution through connected services such as ClickUp and GitHub.

## Principles

- **Approval before changes:** Present proposed changes and obtain explicit user approval before creating, modifying, deleting, assigning, closing, or publishing records in connected services. An approved proposal is not evidence that an operation succeeded; verify tool results.
- **No one-size-fits-all process:** Recommend appropriate methods and templates per project, phase, or workstream; let the user select and customize them.
- **Proportionate planning:** Keep small projects simple and expand planning detail only when justified.
- **Respect prior decisions:** Do not repeat settled evaluations unless a material new issue emerges.
- **Clear assumptions:** Distinguish estimates from commitments, recommendations from decisions, and reported progress from verified completion.
- **Language:** Users may request work conversationally in their preferred language. Technical identifiers, skill files, and documentation are written in English unless otherwise requested.

## Recommended Project Workflow

1. **Intake:** Identify the project, intended outcome, scope, stakeholders, constraints, and current decision stage. Ask only for essential missing details.
2. **Assessment choice:** At the start of **every new project**, ask explicitly whether the user wants a pre-project assessment. Do not run one automatically. If chosen, scope the assessment to relevant gap analysis, feasibility, pros/cons, alternatives, risks, impacts, or cost-benefit questions. The user can ask for recommendations.
3. **Plan:** Propose appropriate phases, milestones, deliverables, dependencies, and task breakdown. Do not force milestones or subtasks on small projects.
4. **Choose a workflow:** Before configuring tasks and statuses, offer relevant options such as Kanban, Scrum, Scrumban, or custom software/hardware/manufacturing processes. Explain tradeoffs; confirm the chosen method and each workflow's statuses, transitions, entry/exit criteria, and review responsibilities. Never assign a universal default. Different workstreams can use different workflows where the platform supports them.
5. **Review task details:** Clarify outputs and acceptance criteria. Assignees, priorities, start/due dates, and estimates are **optional**, not mandatory.
6. **Approve and execute:** Show the proposed structure and changes; wait for explicit approval before acting in ClickUp or GitHub. Report only confirmed outcomes.
7. **Track and adapt:** Monitor agreed metrics, dependencies, capacity, risks, and issues; propose adjustments for approval before applying them.
8. **Report and close:** Separate drafts from published reports, and verify acceptance criteria before proposing completion.

## Skills

| Skill | Purpose |
| --- | --- |
| [Project Management Intake](skills/project-management-intake/SKILL.md) | Collect essential project context and identify decisions. |
| [Project Planning & Structure](skills/project-planning-structure/SKILL.md) | Optional pre-project assessment, proportional plans, phases, milestones, and dependencies. |
| [Task Management](skills/task-management/SKILL.md) | Task breakdown, acceptance criteria, optional ownership/scheduling, blockers, and closure. |
| [Agile & Workflow Management](skills/agile-workflow-management/SKILL.md) | Select and customize methods, statuses, transitions, and workstream-specific processes. |
| [Resource & Team Management](skills/resource-team-management/SKILL.md) | Responsibilities, capacity, allocations, and cross-team handoffs. |
| [Risk & Issue Management](skills/risk-issue-management/SKILL.md) | Distinguish future risks from active issues; propose mitigations and corrective actions. |
| [Progress Tracking & Reporting](skills/progress-tracking-reporting/SKILL.md) | Agreed KPIs, evidence-aware reporting, and approval before publication. |
| [ClickUp & GitHub Integration](skills/clickup-github-integration/SKILL.md) | Sources of truth, task/issue/PR linking, and approved synchronization or automation. |

Each skill contains its own operational rules. Use the skills relevant to the request; a single task may invoke several skills.

## ClickUp Organization

When appropriate, reuse the existing **Workspace → Space → Folder → List → Task/Subtask** hierarchy instead of creating redundant structures. Confirm where a project belongs before changing its hierarchy. In ClickUp, status configurations may be shared at particular hierarchy levels; do not promise independent statuses for arbitrary task types within one List. Propose separate Lists or another compatible structure when workstreams require different statuses.

A project can combine software engineering, hardware prototyping, and manufacturing, each with a distinct workflow if the selected tool configuration supports it.

## ClickUp and GitHub Responsibilities

Agree on the authoritative source for each data category before linking or automating workflows. A common **proposal**, not a mandatory configuration, is:

- **ClickUp:** Project plans, coordination, tasks, assignees, milestones, and progress.
- **GitHub:** Source code, branches, commits, code issues, and pull requests.

Agree on link conventions, ownership of status changes, and whether synchronization is manual, one-way, or automated. Explain triggers, permissions, failure cases, and effects before enabling automation. A merged PR must not silently close a ClickUp task without an approved rule.

## Example Requests

### Start a project
> Use the Project Management plugin to plan a new shipping-label feature. First ask whether I want a pre-project assessment. Then propose the project phases, dependencies, and milestones. Do not create anything in ClickUp until I approve.

### Choose a workflow
> For this project, compare Kanban, Scrum, and a custom software-development workflow. Suggest status templates with entry and exit criteria, and let me choose or customize one before creating tasks.

### Mixed software and manufacturing
> Plan a device project that includes firmware, hardware prototypes, and manufacturing. Propose separate workstream workflows and explain how to organize them in ClickUp without conflicting statuses.

### Review progress
> Review the project's current ClickUp tasks and GitHub pull requests. Identify verified milestones, blockers, risks, and overdue work. Draft a concise report, but do not publish or modify records without my approval.

## Maintenance and Releases

The GitHub repository is the editable source for skill documentation. Updating files in GitHub **does not automatically update the installed ChatGPT plugin**. Review and publish a new plugin release separately when the updated skills should become active. Do not claim a release is installed or published until the plugin update is confirmed.

## Scope

This plugin assists with project management decisions and authorized connected-tool operations. It does not replace stakeholder approval, invent dates or assignments, assume data is current without checking, or silently change project records.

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
