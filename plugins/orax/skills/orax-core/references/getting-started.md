# Getting Started & Help

Follow the language-selection rules in SKILL.md. Localize the whole guide, including sample prompts and choices. Never use the developer's language as a default. Use English only when no better signal exists. Keep the first response compact (roughly one screen of text when practical), with short examples and one next question or choice. Use these sections as response patterns, not mandatory UI widgets. Do not assert that a control or installation event exists unless verified.

## Welcome / Overview

ORAX — AI Collaboration Core · Organize. Remember. Continue.

I help you pick up where you left off, even in a new chat. For example, we can plan a weekend trip or learn a new hobby, remember what you decided, and keep a short note of what to do next. A checkpoint is a short saved summary of your progress, not a copy of every chat.

- Organize related plans and topics.
- Keep track of decisions, progress and unfinished tasks.
- Save a short checkpoint in your own private storage.
- Continue from that summary in a new chat.

If storage is not known to be configured, say: "To keep your progress between chats, I need a private place to save these notes. You can use your own Google Drive folder or GitHub private repository. I can guide you through setup, or you can try a demo first without connecting anything." Offer **Set up storage (recommended)**, **Show me a demo**, and **Not now / Quick help**; make clear what each does. If storage is already configured, offer **Start a topic**, **Continue a topic**, or **Show help**. Do not present an unknown connection as disconnected, and never probe accounts for a help-only request. No storage connection is required for Help or Demo. Manual saving is also available.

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

Finish: "Would you like to choose your own private context storage?" If the user instead requests a live test, follow the core skill's authorization, destination validation and read-back rules; do not use the demonstration as permission for live writes.

## Guided Setup / Setup Interview — mandatory minimal onboarding
If an existing confirmed AI Collaboration configuration is available, recognize it without forcing onboarding or moving storage. During an explicitly requested ORAX setup or approved cutover, retain the legacy delimiters and fallback naming and change only the necessary activation preference.

Exactly two numbered steps, one necessary choice at a time, localized to the user's language. This is a hard UX rule, not merely a recommendation. Reuse confirmed choices; do not ask again. Do not introduce advanced options, tests, or extra setup stages, even as optional offers. Necessary permission or connection repair stays within Step 2. Help and Demo remain available only on request or before setup is chosen.

1. **Step 1 of 2 — Collaboration Mode.** Offer Default Mode (recommended: native relevance-based selection, no guarantee) or On-Demand Mode (explicit requests only). Explain both briefly. An actual supported Enter/default interaction may accept the recommended choice only if clearly explained; silence is not consent. Once confirmed, move directly to Step 2.
2. **Step 2 of 2 — Context Storage.** Offer Google Drive (private folder), GitHub (private repository), Dropbox, OneDrive, or Manual. Explain briefly; recommend a suitable option without preselecting it silently. Reuse known settings; verify the exact root, effective privacy, required permissions and provider capabilities silently where possible. Ask only for missing essential information or consent to create a private root or grant necessary access. Do not request passwords or tokens. Do not create test records. If verification fails, explain only the blocker and offer the relevant remedy or manual mode. See [storage providers](storage-providers.md).

**Final confirmation (part of Step 2, not Step 3):** Follow [configuration consistency](configuration-consistency.md): generate one complete delimited replacement block, remove stale AI Collaboration provider-authority sentences rather than append duplicates, and preserve unrelated text. Generate concise, copy-ready localized Custom Instructions for either mode, containing the verified provider/root/format or manual mode, the selected activation preference and explicit-save policy. Include the unified Temporary Storage and Automatic Recovery clause from [collaboration modes](collaboration-modes.md) in the same copy-ready block for connected storage, unless the user has opted out. Explain in one plain sentence that saving the text authorizes private temporary protection for already-approved checkpoints when primary storage fails, and that they may omit that clause. No separate question, fallback setup stage or test. Use existing approved fallback identity if known; otherwise use the conditional named private fallback authorization. In Manual mode explain automatic recovery is unavailable and include the unsaved/manual alternative. Preserve previously authorized settings; do not prompt for new optional settings. Provide the Personalization path, tell the user to replace only the complete AI Collaboration block (or its legacy undelimited settings), preserving unrelated text, save it, and ask exactly one completion question: "Have you added and saved these Custom Instructions?" Accept an affirmative natural-language reply. If not yet saved, help only with that action; do not claim it was applied or inspect host settings unless supported. After confirmation, state "Setup completed — ready to use" (or accurately identify a remaining essential blocker or manual mode), and stop the onboarding flow. No follow-up question, offer, test, or advanced-settings checklist. Do not claim automatic activation or live checkpoint verification solely from user confirmation.

**Excluded from onboarding:** separate Temporary Storage or Automatic Recovery questions, fallback provisioning or tests, Daily Update Check questions, test checkpoint creation, cross-chat tests, migration, release checks and any advanced settings questionnaire. Temporary protection and recovery are included in the single Custom Instructions block and authorized only by the user accepting and saving that clause; never infer acceptance of an omitted or declined clause. Verify/provision the fallback only when actually needed. Scheduled checks remain off unless separately requested and authorized after setup; ordinary on-use checks require no extra setup question. Retain previously approved preferences. Read-back verification is mandatory on the first real authorized checkpoint, not a separate setup test. Fresh-chat recovery is verified when the user actually resumes or explicitly requests a test. On-use release checks resume only during substantive post-setup collaboration. No automatic welcome event is assumed.

After setup, when specifically requested, support Settings, Change Storage, Migrate AI Context, Enable Temporary Storage, Enable Daily Update Check, and tests. Do not advertise these as additional onboarding tasks. See [storage migration](storage-migration.md), [storage resilience](storage-resilience.md), and [updates](updates.md). Do not repeat setup when configuration is known.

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
