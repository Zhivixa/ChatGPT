# AI Collaboration

Skills-only plugin. Use ChatGPT Chat and Projects for communication, and the standard GitHub connection for durable context. Keep plugin source separate from subject records, which belong in a user-configured private GitHub repository. No custom MCP, external server or autonomous agent is required.

## Usage

- Resume the subject: read the current context and latest checkpoint.
- Save a session checkpoint: record verified results, decisions, blockers and next steps.
- Start a new subject: choose a canonical subject path and avoid duplication.

GitHub access and a user-configured private context repository are prerequisites for persistence. Account plugin creation does not guarantee activation in every chat or mobile client. Configure Project Instructions or Custom Instructions for the preferred default; use the plugin explicitly if needed. No automatic background capture or full chat export.

## Configure your context repository

Create a private repository under an owner you control (for example, `your-org/AI-Context`). Grant the standard GitHub connection access, then specify its exact owner/repository name in your ChatGPT Project Instructions or Custom Instructions. The plugin verifies the target and its private visibility before writing; no default account or repository is assumed.
