# Public Plugin Development Policy

These rules apply to all contributors and AI assistants, every plugin, and all files and release assets in this repository. Treat the repository as public-distribution source regardless of its current visibility.

## Generic by design

- Build reusable, independently installable plugins for arbitrary users and organizations. Never hard-code a particular account, owner, organization, company, repository, workspace, project, customer, internal service, host, or resource identifier.
- Resolve user-specific settings at runtime from the user's explicit configuration or authorized connection. Provide safe setup instructions, validate the target and permissions, and stop rather than guessing a private resource. No developer-owned account or private resource may be required for ordinary use.
- Keep all personal and organization-specific context, preferences, session records, internal documentation, real examples, and configuration outside this repository and its packages. Use synthetic examples, neutral placeholders, and public documentation only. Never copy private conversation content into public source.
- Do not include personal names, email addresses, contact information, internal identifiers, private URLs, customer data, credentials, tokens, secrets, or proprietary company material in source, comments, manifests, metadata, screenshots, tests, documentation, logs, or release assets. Use neutral contributor metadata and privacy-preserving commit identities where supported.
- Use only authorized integrations and least-privilege access; never broaden resource visibility or permissions to make a plugin work.

## Before committing or releasing

- Review the entire change, including hidden files, compatibility manifests, examples, tests, images, configuration, and generated assets, for private data and hard-coded dependencies. Keep generic functionality intact.
- Before public distribution, inspect the packaged files and validate manifests, skill references, configuration setup, and use by an independent user where feasible. Report unverified checks honestly.
- Check Git history, refs, release assets, and other repository surfaces for previously exposed private data before making a repository public. Removing a file from the current branch is not a historical purge. Do not claim complete removal without verification.
- Keep public source and private user configuration separate. Do not publish, share, or change visibility of private resources. Public source does not by itself establish availability in an app's plugin directory; follow the applicable distribution and review process.
- Any exception requires a policy change approved by the repository owner; do not silently bypass these rules.

