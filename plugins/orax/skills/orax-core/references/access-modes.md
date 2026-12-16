# Access modes and manual continuity

Default continuity works from available context without connected personal storage. Disabled or Unconfigured personal persistence never permits personal-store discovery, reads, writes or fallback. Manual export is user-managed. Authorized project-native sources remain independent. Connected access is only for Enabled persistence and verified permissions.

AI Collaboration is designed for ordinary text chat. No special paid service, plugin extension, custom server, or developer-owned account is required by the workflow itself. Actual installation, usage limits, storage connections and permitted actions depend on the user's ChatGPT account and device. Do not guarantee Free-plan support or tell users to upgrade without verifying the specific missing capability.

| Mode | Requirement | What works |
| --- | --- | --- |
| Connected | Authorized provider connection with read/write access to a verified private root | Read context, save authorized checkpoints, verify stored results |
| Read-only | Authorized provider read access | Recover saved context; draft Markdown for manual saving |
| Manual | Ordinary text chat; user-managed storage | Create summaries and checkpoints, manually save and provide them in later chats |

## Temporary failure

Connected or read-only access may become temporarily unavailable. Follow [storage resilience](storage-resilience.md): continue the current task, use only a verified approved private fallback for pending authorized checkpoints, and retry on a later relevant use. If no durable fallback is accessible, provide explicitly unsaved text. Do not claim chat history or Memory is a persistent cross-chat queue.

## Quick start without a connector (or without the plugin)

1. Create a ChatGPT Project if available, name it for a topic, and start related chats there. Move eligible existing chats with the chat menu if supported. Storage subject folders do not move, group or export actual ChatGPT conversations.
2. Ask ChatGPT: "For this subject, preserve approved decisions, verified results, open questions and the exact next step. When I ask for a checkpoint, return a short current context and a dated session summary as Markdown. Separate proposals from decisions. Do not invent results."
3. When ready to switch chats, ask: "Prepare a checkpoint I can save myself." Produce two copy-ready Markdown blocks using [context format](context-format.md). Label them `CONTEXT.md` and `sessions/YYYY-MM-DD-<unique-slug>.md`, with subject-relative paths and explicit unsaved status. Do not include secrets or unnecessary personal information.
4. Save the blocks yourself in your own private GitHub repository, restricted Google Drive/Dropbox/OneDrive folder, or private local files. If using GitHub, use Add file / Create new file or edit the existing context file; do not overwrite historical session files. A free GitHub account can own private repositories, subject to GitHub limits. No token or password should be pasted into chat.
5. In the next chat, paste or attach the saved `CONTEXT.md` and relevant checkpoint (subject to upload availability), then say: "Resume this subject from the provided context; confirm the next action." Distinguish user-provided records from independently verified results.

Manual mode is not automatic synchronization. If the user has read-only access, retrieve existing context but follow steps 3–4 for new records. Never claim saving until verified or explicitly reported by the user. Users can switch to connected mode later without changing their subject layout.

## Capability check

For setup, confirm only the capabilities needed: whether the selected provider connection is present and authorized, and whether the target is private with the required permission. A missing capability affects only that operation; keep Help, Demo and copy-ready checkpoint drafting usable. Avoid account probing for a fictional demo. Direct users to current official help when platform capabilities vary.

See [storage providers](storage-providers.md) for provider selection, exact destination checks and format mapping.
