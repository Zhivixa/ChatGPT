# Storage provider selection and routing

## Select a primary destination

Keep the context model independent of storage. Follow [configuration consistency](configuration-consistency.md) for one private active configuration and provider-neutral subject records. Only when External Personal Context Persistence is enabled, one selected provider and one verified private root are authoritative for personal context. Disabled or unconfigured means no personal provider discovery, reads, writes or fallback. Project-native authority is independent. Do not require users to know Git or purchase a plan. Offer GitHub for version-controlled technical work and Google Drive for familiar folder/document workflows as the first two choices. Dropbox and OneDrive are optional where the current account has compatible actions. Manual storage works with any private location. Never make a root public to enable access.

Ask only missing questions, one at a time. In private Project Instructions or Custom Instructions, record the provider and exact root locator (repository owner/name or authorized folder URL/ID), and preferred format. Do not assume a setting persists without user action. Do not change existing settings just because a new version offers more providers. Keep configurations and private identifiers outside public plugin source.

## Provider-specific behavior

| Provider | Root | Preferred representation | Routing |
| --- | --- | --- | --- |
| GitHub | Private repository | Markdown files | Standard GitHub connection; validate repository and permissions; use guarded writes/commits. |
| Google Drive | Restricted folder | Google Docs or Markdown files if supported | Standard Google Drive connection; verify folder identity and effective sharing, including inherited access; inspect available read/create/edit/folder actions. Use native Docs only if compatible actions and parent placement are supported. |
| Dropbox | Restricted folder | Markdown files | Use available official connector actions; browse/read where supported; never assume write access from a library mount. |
| OneDrive | Restricted folder | Markdown files or editable documents | Use available official connector actions and account type; check folder and effective permissions. |
| Manual / other | User-managed private folder | Markdown files | Return copy-ready text and intended paths; user saves and supplies the files later. |

Use [context format](context-format.md) for the same logical paths across providers. For Google Docs, use stable document titles README and CONTEXT and the dated session title without the .md suffix; preserve heading structure, use document IDs and verified links, and do not create duplicate names. If folder creation or exact placement is unsupported, guide the user to create folders manually. Do not save to a default Drive root or use a guessed ID. Do not silently convert or duplicate existing context files; ask before adopting a different physical format.

## First-time root creation

A connected account is not the same as a configured storage root. During setup, if a root is missing, offer to create a private root named AI-Context (suggested, editable) or use an existing one. Describe what will be created and obtain explicit permission; never assume a welcome, setup keyword or connection grants creation permission. Prefer the user's own unshared My Drive root for Google Drive, not shared drives or shared parent folders. Check available folder creation, parent placement and permission metadata actions first. After creating the empty folder, verify the returned ID, parent, effective sharing and permissions before writing any context. For other providers, use equivalent supported native actions; if creation or privacy verification is unavailable, guide the user to create a restricted root themselves and use manual mode if necessary. Never create duplicates automatically, change sharing, or move old data as part of initial setup. Do not offer or create a test checkpoint during onboarding or in its completion response. Verify the first real user-authorized checkpoint by read-back; test only when separately requested. Save the chosen locator only in private user instructions with the user's involvement.

## Capability and permission checks

Discover the actual connected provider actions in the current chat. Read access, create access, update access, folder placement, and verification of non-public sharing are separate capabilities. Check permissions at the intended root and destination; folder membership can expose records to other people, so verify the intended audience, not just possession of a link. Treat unknown sharing as unverified; if it cannot be checked, offer manual saving. Never ask for passwords or access tokens. Do not use public web search to retrieve private documents. Use native connector IDs when available. A mounted/read-only file view does not confer permission or functionality to create or edit files. In particular do not attempt unsupported writes to read-only Dropbox or shared Drive locations. If a writable native connector is not available, use read-only or manual mode; no workaround that widens sharing.

## Checkpoint and resume

For live saves, verify the user-authorized subject and root, then read existing context and session index. Create a unique dated checkpoint, verify its content and link, then update the current context and index with guarded revision checks when available. If reliable conflict protection is unavailable, check the current content/revision before updating and avoid replacing concurrent changes; use a manual update when an existing record cannot be safely updated. Report any partial write and exact unsaved records. For recovery, fetch exact IDs or canonical paths in the selected root and distinguish stale/unverified records. Never claim Git-style history, atomic commits or full parity on other providers. Manual drafts retain portable content and never imply successful persistence.

## Changing providers

After setup, on an explicit request to change or migrate storage, follow [storage migration](storage-migration.md) in full. Support switch-only, migrate-and-switch, and move with separately authorized cleanup. Verify both roots, permissions, complete inventory, converted content, internal references, conflict handling and pending envelopes before cutover. Do not offer migration during onboarding, migrate automatically, dual-write, continuously sync, or claim a successful transfer without destination read-back.
