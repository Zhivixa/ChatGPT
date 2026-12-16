# ORAX Workspace integration — source migration

This directory preserves the organization-local Workspace guidance source, not a second ChatGPT plugin or an executable runtime. The only user-facing ORAX plugin has seven entry skills. This directory is excluded from its distributable archive by the package allowlist.

The guidance files retain their original contents from the approved source revision `b193b65ee34441acf3da68f886052c56dcc6972b`. They are migration inputs, not a new runtime policy or permission grant. Existing registered Workspace operations still require the organization's current verified policy, native authorization and supported tools. Do not execute from this reference copy or fall back to publisher guidance when an organization binding fails.

The outstanding installation/upgrade migration must separate native Workspace configuration and organizational policy from plugin distribution, preserve authorization boundaries, and pass installer and upgrade tests before removing the previous source dependency. No existing organization is modified by this migration copy.
