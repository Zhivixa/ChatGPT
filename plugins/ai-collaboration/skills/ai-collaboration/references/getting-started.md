# Getting Started & Help

Follow the language-selection rules in SKILL.md. Localize the whole guide, including sample prompts and choices. Never use the developer's language as a default. Use English only when no better signal exists. Keep the first response compact (roughly one screen of text when practical), with short examples and one next question or choice. Use these sections as response patterns, not mandatory UI widgets. Do not assert that a control or installation event exists unless verified.

## Welcome / Overview

AI Collaboration — Organize. Remember. Continue.

I help you pick up where you left off, even in a new chat. For example, we can plan a weekend trip or learn a new hobby, remember what you decided, and keep a short note of what to do next. A checkpoint is a short saved summary of your progress, not a copy of every chat.

- Organize related plans and topics.
- Keep track of decisions, progress and unfinished tasks.
- Save a short checkpoint in your own private storage.
- Continue from that summary in a new chat.

If storage is not known to be configured, say: "To keep your progress between chats, I need a private place to save these notes. You can use your own Google Drive folder or GitHub private repository. I can guide you through setup, or you can try a demo first without connecting anything." Offer **Set up storage (recommended)**, **Show me a demo**, and **Not now / Quick help**; make clear what each does. If storage is already configured, offer **Start a topic**, **Continue a topic**, or **Show help**. Do not present an unknown connection as disconnected, and never probe accounts for a help-only request. No storage connection is required for Help or Demo. Manual saving is also available.

## Quick Help / Keywords

Recognize case-insensitive English keywords and natural-language equivalents in the user's language. Interpret short keywords only when AI Collaboration is selected or clearly the topic.

| Intent | Example prompts |
| --- | --- |
| Overview | Overview; Welcome; What can you do?; How can you help me? |
| Quick help | Help; Commands; Show me examples |
| Demonstration | Demo; Interactive demo; Show me how it works |
| Guided setup | Getting started; Setup; Onboarding; Choose storage; Configure context storage; Setup interview |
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

## Guided Setup / Setup Interview

Use exactly two primary steps, localized in the user's language. Ask one necessary question at a time; reuse confirmed settings. Keep help/demo available without setup.

1. **Collaboration Mode.** Explain Default Mode (recommended: native relevance-based selection and persistent preference, no guarantee) and On-Demand Mode (explicit requests only). Default is the suggested choice, not silent consent; accept Enter/default only when an actual interaction supports it and the user has been told what it means. Allow change or skip. Follow [collaboration modes and titles](collaboration-modes.md).
2. **Context Storage.** Offer Google Drive private folder, GitHub private repository, Dropbox, OneDrive, or Manual. Explain each simply. Reuse confirmed provider/root; check supported connection and permissions and guide connection only if needed. Obtain exact root identity; offer a new private AI-Context folder/repository only with explicit permission and verified capabilities. Never request tokens/passwords. Verify privacy and read/write permissions under [storage providers](storage-providers.md). Explain optional temporary protection within this step; obtain separate explicit authorization for a verified private host fallback and automatic retry of authorized checkpoints. See [storage resilience](storage-resilience.md). If no fallback is available, keep ordinary chat usable.

After the two steps, generate copy-ready localized Custom Instructions based on actual mode/provider/root; for Default Mode show recommended text and device-specific Personalization path, preserve existing instructions, and ask the user to apply it. On-Demand Mode may record storage root without a default activation preference. Do not claim to apply host settings. Offer a relevant fresh-chat test and an authorized storage read-back test. No repeated setup when settings are known; allow reconfiguration and revocation at any time. Optional release-check scheduling remains separately offered, never forced.

## Limitations and privacy

A plugin skill is an instructional workflow, not a separate storage service. Connected persistence requires an eligible provider connection with the required actions and verified private destination. Manual persistence is available when the user saves the generated Markdown themselves. Plugin installation and connector capabilities depend on actual account and device availability. No automatic post-install message, background saving, full chat export, guaranteed context-limit detection, or guaranteed activation on every turn/device. No custom MCP or developer-owned private repository is required. Never promise to access information or perform actions unsupported by the active tools.

## More short examples

Offer at most two examples initially; expand only on request. Use fictional examples and translate prompts and explanations to the user's language, keeping file names unchanged.

- Hobby: "Help me start a small herb garden." Remember which herbs were chosen, what supplies are needed, and what to do next.
- Everyday planning: "Help me organize a birthday party." Remember the chosen theme, the shopping list and the remaining tasks; avoid storing names, addresses or other personal details by default.
- No connector: "Prepare a checkpoint I can save myself." Return two labeled Markdown blocks for the current context and dated session, clearly marked unsaved. In the next chat, paste the saved context and ask to resume.

For a first-use interview, ask one question at a time; if storage is unconfigured, offer the recommended storage setup immediately after the brief overview. Ask what the user wants to organize when relevant. Explain choices and safe defaults, including how to skip; do not treat silence as permission to create anything. Do not require technical vocabulary or configuration before showing a demo. Allow skipping setup and returning to help at any time.

## Optional daily update check

During first explicit setup, offer the default daily check described in [update guide](updates.md) with a simple Enable / Not now choice, noting schedule allowance and possible notifications. No user-entered schedule or repository URL is needed. Do not force it, create duplicates, or claim background execution without confirmation. On-use and manual checks remain available subject to host capability.
