# ORAX

## Overview

ORAX is a skills-only ChatGPT plugin that helps you organize ongoing conversations, recover previous decisions and continue projects. Its seven skills share one continuity workflow, with optional private storage for approved summaries and checkpoints.

**Orchestrate. Remember. Act. eXtend.** ORAX is a concise, voice-friendly name: each letter expresses a guiding principle, not a historical etymology.

![ORAX philosophy — Orchestrate, Remember, Act, eXtend](docs/assets/orax-philosophy.svg)

![ORAX overview — user, ChatGPT, seven skills and private context storage](docs/assets/orax-overview.svg)

All subjects and projects are standalone by default, including organization-owned repositories. All-in-One Workspace is an optional integration selected only on explicit request for the subject or an already verified, user-confirmed binding for that subject. No Workspace installation or registration check is required for ordinary collaboration.

## Recommended Requirements

ORAX works without external storage. To retain context across chats and get the most from ORAX, we recommend preparing the following before installation:

1. **GitHub account:** [Create a free GitHub account](https://github.com/signup) if you do not already have one.
2. **GitHub connection in ChatGPT:** Find and install the GitHub plugin from ChatGPT's plugin directory, connect your GitHub account and authorize access to your intended context repository.
3. **Private context repository:** [Create a repository on GitHub](https://github.com/new), preferably named `AI-Context`. Set its visibility to **Private** and keep it under your personal account, with no additional collaborators or shared access. Initialize it with a README and keep the default branch (normally `main`).
4. **Repository access:** Verify that ChatGPT can access this specific repository through the GitHub connection. Use the repository URL during ORAX setup.

Your context repository stores approved conversation summaries, decisions, progress and checkpoints so you can resume later. ORAX does not automatically archive complete chat transcripts. Nothing is saved without your explicit authorization.

GitHub is recommended, not mandatory. Google Drive and other supported private storage options are also available; you can skip external storage altogether.

## Installation, Setup & Configuration

**Install ORAX.** Copy this request into ChatGPT (select Plugin Creator if required):

> Download the ORAX plugin from https://github.com/Zhivixa/ChatGPT/tree/main/plugins/orax and validate its skills-only package. Create and install it as my private ChatGPT plugin. If ORAX is already installed, keep the existing identity and ask before updating it. Do not create a duplicate.

Open the returned plugin page and complete installation if prompted. Plugin Creator and installation availability depend on your account and device. A validated package can also be obtained from the [ORAX package validation workflow](https://github.com/Zhivixa/ChatGPT/actions/workflows/orax-private-package.yml).

**Set up ORAX.** Open ORAX and send:

> @ORAX Setup

Read each setup step carefully. Choose whether to enable external context storage. If enabled, select your provider and verify your private repository or folder. Copy the generated configuration into ChatGPT's Custom Instructions if prompted, replacing only the previous ORAX-related configuration, then confirm that you saved it.

## How to Use ORAX

Open a new chat, select ORAX and start with a subject:

> @ORAX Use ORAX for this conversation. My subject is Garden Planning. If this subject already exists, synchronize its recorded history and current state, show me the report and wait for my confirmation. Otherwise, start a new subject.

- **Invoke ORAX once per chat.** You do not need to repeat `@ORAX` in every follow-up while ChatGPT keeps the plugin available in that conversation. Continue naturally; if availability is lost, select ORAX again.
- **Continue an existing subject or start a new one.** Existing subjects use the shared Core synchronization operation, a grounded evidence report, and one explicit confirmation before work. ORAX checks for completed work throughout collaboration. New subjects do not require historical synchronization. A new subject does not automatically create storage records.
- **Save when you choose.** Explicitly request a checkpoint to preserve progress for a future chat.

For example, continue with:

> What did we decide last time?

> What should we do next?

> Save a checkpoint for this subject.

### User Guides & Examples

The following guides provide conversational examples in English, Spanish and Persian.

| Guide | Examples |
| --- | --- |
| [Unified Continuity](docs/continuity.md) | Everyday conversations, existing subjects, context recovery and checkpoints |
| [Software Development](docs/software-development.md) | Development, architecture, testing and releases |
| [Project Management](docs/project-management.md) | Tasks, planning, milestones, priorities and progress |
| [All-in-One Workspace](docs/all-in-one-workspace.md) | [User Guide](docs/all-in-one-workspace.md#user-guide) · [Administrator Guide](docs/all-in-one-workspace.md#administrator-guide) |
| [Infrastructure & IT](docs/infrastructure-it.md) | Servers, networking, infrastructure and IT operations |
| [Research & Analysis](docs/research-analysis.md) | Research, evidence and comparisons |
| [Documentation](docs/documentation.md) | Technical and business documentation |


To update ORAX, say `@ORAX Update` or ask it to update itself. It checks the original published release catalog, reports the exact verified newer version if available, and updates the existing private identity after confirmation when Plugin Creator is supported. A development branch is not a published release.
