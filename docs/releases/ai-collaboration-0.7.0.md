# AI Collaboration 0.7.0 source release

Date: 2026-12-10. Pinned source commit: 77cdcfdc1ee7586dfac3761c5199aaa6e613b833. Complete package: [ZIP](../../packages/ai-collaboration/0.7.0/ai-collaboration-0.7.0.zip); SHA-256: `31e1e8855843d3f790b5ef8f38862f0227fcfbfe5ddc780240513c0b4385680b`; size: 71214 bytes; 14 files. Both manifests use version 0.7.0. Original MCP config and icon retained. The archive is built from the pinned source, with root manifests, skill and references; ZIP entry bytes and CRCs checked against source; SHA-256 self-tested and calculated. No user-specific private context added.

## Changes
- Localized two-step setup: Default/On-Demand Collaboration Mode and private Context Storage
- Copy-ready Custom Instructions with Personalization guidance; native relevance-based skill routing
- Authorized private fallback, pending checkpoint recovery and deferred on-use synchronization; manual fallback when unavailable
- Canonical subject title alignment when supported, otherwise suggested title; no new MCP dependency

## Limitations and acceptance tests
Source/package validation is not a live host test. Installed private plugin remains unchanged until user requests an update. Test independent new chats without plugin invocation, both setup modes and languages, provider permissions, an authorized isolated outage simulation with private fallback discovery and replay, duplicate/conflict handling, and canonical chat title behavior. No supported current-chat rename action was available in the implementation session, so manual title suggestion is required there. No guarantee of cross-chat pending persistence or background sync; verify host capability and consent first. Public Marketplace approval, live update MCP catalog deployment, and historic privacy remediation are not verified. The package is for direct source distribution, not a Marketplace approval claim.
