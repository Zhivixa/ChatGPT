# AI Collaboration

Hybrid plugin for chat-first collaboration and durable subject context in user-selected private storage. GitHub and Google Drive are the primary options; Dropbox, OneDrive and manual storage are alternatives. Actual connector capabilities vary by account and platform. No custom MCP, external server or autonomous agent is required.

## Getting started

Select the plugin and try **Overview**, **Help**, **Demo**, or **Getting Started** in your language. The [Getting Started & Help guide](skills/ai-collaboration/references/getting-started.md) includes a fictional walkthrough and conversational setup interview. Help and demo require no connector and make no writes. Installation alone does not guarantee an automatic welcome message. The first explicit welcome uses the user's language (English only if no language signal is available), everyday examples, and an invitation to set up private storage if none is known. Setup can be skipped for a no-write demo.

## Two-step setup (0.8.2)

Choose Collaboration Mode (Default recommended, or On-Demand), then configure private Context Storage. After Step 2, provide localized copy-ready Custom Instructions for either mode and obtain confirmation they were saved; then finish setup. The single instructions block includes conditional private Temporary Storage and Automatic Recovery for connected storage unless declined; saving the retained clause authorizes protection of previously approved checkpoints only. Fallback verification and provisioning are deferred until needed. No separate advanced questions, migration or test offers appear in onboarding. The skill does not modify host settings or guarantee activation. Related chats use the canonical subject title when supported, otherwise the skill offers a suggested title. See [collaboration modes](skills/ai-collaboration/references/collaboration-modes.md).

## Choose your storage

Read the [storage provider guide](skills/ai-collaboration/references/storage-providers.md). Choose one private repository or restricted folder, grant the official connection the required permissions where supported, and record the exact provider and root in your private instructions. Existing GitHub configurations remain valid. Never publish context to make it accessible. Google Drive can use native Docs or Markdown when supported; each provider must be checked for actual actions and private sharing. After setup, users can request Change Storage, Migrate AI Context or Move AI Context. See the [storage migration guide](skills/ai-collaboration/references/storage-migration.md) for verified private copy, format conversion, conflict protection, cutover and separately authorized source cleanup. No automatic migration. An explicitly authorized, verified private host fallback can protect pending checkpoints during outages and retry them on a later relevant invocation; see [storage resilience](skills/ai-collaboration/references/storage-resilience.md). No background synchronization or guaranteed cross-chat persistence.

## Usage

- Start a subject, record approved decisions, and save a dated checkpoint.
- Resume from the current context and most relevant checkpoint.
- Verify stored results, or use copy-ready drafts if writes are unavailable.

## Free-first and manual fallback

The workflow itself does not require a paid service. Plugin and connector availability depend on the ChatGPT account and device. If installation or connector access is unavailable, use the [manual continuity guide](skills/ai-collaboration/references/access-modes.md) in ordinary chat. Organize actual chats using ChatGPT Projects when available; storage folders group summaries, not chat transcripts. Keep private user data out of public plugin source.

## Updates

Checks prefer the registered read-only Zhivixa Plugin Services MCP server, with direct public GitHub fallback. The MCP server only handles public release data; it cannot read private context or install updates. Checks use the public [Zhivixa source](https://github.com/Zhivixa/ChatGPT) and its release catalog, when accessible anonymously. Automatic checks run when the plugin is used, daily checks are optional only on a separate post-setup request with one-time consent and host scheduling support, and manual checks are available on request. Installation does not start a background service. Updates require explicit approval and a supported same-identity update action; no GitHub connector is needed for public retrieval. See [update guide](skills/ai-collaboration/references/updates.md).

## Configuration consistency (0.8.2)
Replace the entire delimited AI Collaboration configuration block during setup or migration; preserve unrelated preferences. The configured Context Storage is authoritative. Current subject summaries remain provider-neutral; historical provider facts are preserved. See [configuration consistency](skills/ai-collaboration/references/configuration-consistency.md).
