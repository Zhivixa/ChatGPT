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

Use a brief conversational interview, one necessary question at a time. Reuse known answers; do not require setup to view Help or Demo.

1. Explain that private storage is needed for durable saved progress. Ask what service the user prefers, if unknown: Google Drive (a private folder, easy for most people), GitHub (a private repository, useful for version history), or Other / Manual. Offer Dropbox and OneDrive under Other. Reuse a previous explicit selection. Explain what each choice means in ordinary language, including that the user can skip setup and try the demo. Do not require technical terminology.
2. Check the selected provider's available connection and relevant actions. If not connected or not available, guide the user to connect the official provider app in ChatGPT when supported, then retry; distinguish missing connection from unavailable tool or permission. If already connected, do not ask to connect again. Ask whether they already have a private folder/repository or want help creating a new one named `AI-Context` (suggested, not mandatory). For Google Drive and other drives, offer creation in their own private drive only with explicit approval and verified capability; otherwise guide them to create it and supply the folder link. For GitHub, guide private repository creation or offer it only when supported and authorized. Do not search unrelated private files or reuse a same-name folder without confirming its identity. Obtain exact root ID/link or owner/name. Never ask for tokens or passwords. Manual mode requires no connector.
3. Follow [storage providers](storage-providers.md) to verify identity, effective sharing, and actual read/create/update/placement capabilities. Missing or unverifiable capabilities lead to read-only or manual mode, not public sharing or a different destination.
4. Offer a private configuration snippet: "Use AI Collaboration for ongoing subjects. My context provider is Google Drive and my private context folder is [my folder link]. Save checkpoints only when I authorize them. Use Chat first." Substitute the user's actual chosen provider and root only in private instructions.
5. Ask for the first subject if not known. Offer an authorized first checkpoint and read-back test or resume an existing subject. Report real results separately from simulations. Switching storage is not automatic migration.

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
