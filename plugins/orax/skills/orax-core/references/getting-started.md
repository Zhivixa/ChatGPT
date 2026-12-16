# Getting Started & Help

Follow the language-selection rules in SKILL.md. Localize the whole guide, including sample prompts and choices. Never use the developer's language as a default. Use English only when no better signal exists. Keep the first response compact (roughly one screen of text when practical), with short examples and one next question or choice. Use these sections as response patterns, not mandatory UI widgets. Do not assert that a control or installation event exists unless verified.

## Welcome / Overview

ORAX — AI Collaboration Core · Organize. Remember. Continue.

I help you pick up where you left off, even in a new chat. For example, we can plan a weekend trip or learn a new hobby, remember what you decided, and keep a short note of what to do next. A checkpoint is a short saved summary of your progress, not a copy of every chat.

- Organize related plans and topics.
- Keep track of decisions, progress and unfinished tasks.
- Save a short checkpoint in your own private storage.
- Continue from that summary in a new chat.

If personal storage preference is unknown, explain the benefit before asking: "ORAX helps you continue conversations and projects by default. To get the most out of ORAX, enable External Context Storage in your own private Google Drive folder or GitHub repository. This unlocks richer durable recovery of summaries, decisions, conclusions and checkpoints, organized knowledge you control, backup and easier handoff across chats and AI agents when they have authorized access. Without it, ordinary continuity and project work still function using available context, but cross-chat recovery may be limited. Only approved checkpoints are saved. Would you like to enable private storage?" Offer Enable External Context Storage (recommended, initially selected) and Continue without External Storage, followed by a single Continue button when supported; Demo remains available separately. Initial selection is only a UI recommendation, not consent. Explain that storage unlocks persistence-dependent capabilities, not every tool or module. If configuration is known, reuse it; no unnecessary setup. Manual export is available on request.

## Quick Help / Keywords

Recognize case-insensitive English keywords and natural-language equivalents in the user's language. Interpret short keywords only when ORAX is selected or AI Collaboration is clearly the topic.

| Intent | Example prompts |
| --- | --- |
| Overview | Overview; Welcome; What can you do?; How can you help me? |
| Quick help | Help; Commands; Show me examples |
| Demonstration | Demo; Interactive demo; Show me how it works |
| Guided setup | Getting started; Setup; Onboarding; Choose storage; Configure context storage; Setup interview |
| Change storage | Change my AI Context storage; Move my context from Google Drive to GitHub |
| Optional settings | AI Collaboration settings; Enable daily update checks |
| Begin | Start a new subject called Weekend Trip |
| Recover | Resume Weekend Trip from its latest checkpoint |
| Status | Show current status and next step for Weekend Trip |
| Decision | Record this approved decision for Weekend Trip |
| Checkpoint | Save a checkpoint for this subject |
| Close | Close this session and save its checkpoint |

Explain that these are natural-language examples, not strict slash commands. Do not infer permission to save from a help example quoted for discussion.

## Interactive Demo (simulation)

Label every demonstration as simulated and use fictional data only. Do not call storage connectors, read private records, create files or make writes. Show the whole flow briefly or proceed one step at a time if requested.

1. **Chat 1** — user: "Help me plan a weekend trip." Fictional goal: a relaxing two-day trip.
2. **Decision** — user chooses a lakeside visit and a fictional budget of $200. A picnic is only an idea; no bookings are made.
3. **Checkpoint** — user: "Save where we left off." Simulated summary: decided = lake and $200 budget; done = draft packing list; still to do = choose lunch; next step = compare picnic and cafe options. Say that a real save would keep this summary in the user's private storage.
4. **Chat 2** — user: "Let's continue planning our trip." Show the recovered summary and next action. Explicitly label this as a simulated retrieval, not a real save or new chat.

Use plain language, not filenames, architecture, code or Git terminology unless asked. No real travel recommendations or transactions are needed for this fictional example.

Finish: "Would you like to enable your own private context storage to unlock durable recovery and portable knowledge?" If the user instead requests a live test, follow the core skill's authorization, destination validation and read-back rules; do not use the demonstration as permission for live writes.

## Guided setup — optional personal persistence

The selection and confirmation model is defined in `core/setup.mjs` (pure planning, not a host UI implementation). The actual installation/first-use surface depends on host support; never claim a button or automatic launch is available without verification.

Do not ask users to select a continuity mode. Default continuity works when ORAX is invoked for relevant work; preserve explicit legacy On-Demand or opt-out preferences. Setup is on explicit first-use or setup intent, not guaranteed at installation.

1. Explain the benefits and show two radio choices: Enable External Context Storage (recommended, initially selected for new unconfigured users) or Continue without External Storage. Show one primary Continue button below the choices. Clicking Continue explicitly confirms the selected option; route Enable to provider selection and verification, or Disable to the no-storage completion/configuration path. Before confirmation keep the actual persistence state Unconfigured; no provider discovery or writes. Do not reset a user's changed selection on redraw or override an existing confirmed preference. If interactive controls are unsupported, state that Enable is the suggested default and ask the user to reply Continue to confirm it or choose Continue without External Storage. Silence, dismissal or installation is never confirmation. If a confirmed legacy connected configuration already exists, recognize it as enabled; preserve provider, root, format and consent. No duplicate root or onboarding. If disabled, do not inspect personal providers or fallback; continue with available host and authorized project-native context.
2. Only if enabled: offer Google Drive or GitHub first, then supported Dropbox/OneDrive. Verify the exact private root, ownership, access, required permissions and format; request consent for new empty root creation if necessary. Manual user-managed export is an alternative, not connected storage. No test records. Explain actual limitations and allow declining.
3. Provide one concise localized configuration block using [configuration consistency](configuration-consistency.md), retaining the legacy delimiters and fallback identity. Include explicit persistence preference, default continuity or retained opt-out, save-only-with-authorization, privacy, and when enabled the conditional fallback clause from [collaboration modes](collaboration-modes.md) unless declined. Tell the user to replace only the old block, preserving unrelated instructions. Obtain the normal saved confirmation if settings need changing; do not claim host changes without evidence. If the user declines storage, no provider connection is required. Finish without extra questions. This confirmation is part of setup, not a storage test.

Do not introduce separate fallback, scheduling, migration or testing questions. Enable/disable persistence or change storage later only on explicit request. Disabling pauses personal reads, writes and pending retries; it does not delete records or disable authorized project-native work. Re-enable only with explicit consent and verified original target. Follow [storage migration](storage-migration.md) for separately authorized migrations.

## Limitations and privacy

A plugin skill is an instructional workflow, not a separate storage service. Connected persistence requires an eligible provider connection with the required actions and verified private destination. Manual persistence is available when the user saves the generated Markdown themselves. Plugin installation and connector capabilities depend on actual account and device availability. No automatic post-install message, background saving, full chat export, guaranteed context-limit detection, or guaranteed activation on every turn/device. No custom MCP or developer-owned private repository is required. Never promise to access information or perform actions unsupported by the active tools.

## More short examples

Offer at most two examples initially; expand only on request. Use fictional examples and translate prompts and explanations to the user's language, keeping file names unchanged.

- Hobby: "Help me start a small herb garden." Remember which herbs were chosen, what supplies are needed, and what to do next.
- Everyday planning: "Help me organize a birthday party." Remember the chosen theme, the shopping list and the remaining tasks; avoid storing names, addresses or other personal details by default.
- No connector: "Prepare a checkpoint I can save myself." Return two labeled Markdown blocks for the current context and dated session, clearly marked unsaved. In the next chat, paste the saved context and ask to resume.

For a first-use interview, ask one question at a time; if storage is unconfigured, offer the recommended storage setup immediately after the brief overview. Ask what the user wants to organize when relevant. Explain choices and safe defaults, including how to skip; do not treat silence as permission to create anything. Do not require technical vocabulary or configuration before showing a demo. Allow skipping setup and returning to help at any time.

## Optional settings (post-setup only)

Only when the user explicitly requests settings or the relevant feature, explain optional daily checks or private temporary protection and ask for appropriate authorization if not already granted in their saved unified instructions. In a real primary-storage outage, use the approved conditional fallback without another question if all verification requirements are met; ask only for an actual missing permission or unresolved privacy/identity blocker. Never ask about these during onboarding or after its completion message. For migration requests, use [storage migration](storage-migration.md).
