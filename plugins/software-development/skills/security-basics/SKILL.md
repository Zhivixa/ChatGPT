---
name: security-basics
description: Apply risk-based software security standards with Basic, Standard, and High profiles and secure configurable defaults.
---

# Security Basics

## Purpose
Provide practical security controls across libraries, applications, and sensitive services without imposing the same operational overhead on every project.

## Applicability and security profiles
Choose a profile according to exposure, data sensitivity, and deployment context. Default to Standard for applications and services, Basic for low-risk libraries and internal utilities, and High for internet-facing systems with sensitive data or elevated impact. A profile is a baseline, not proof of security. Document deviations and their risk.

### Basic
- Never commit credentials, API tokens, private keys, or production secrets to source control. Use environment variables or .NET User Secrets locally, and approved secret storage in deployment.
- Validate untrusted inputs at trust boundaries, parameterize database queries (including Dapper and EF Core), and use context-appropriate output encoding.
- Apply least privilege to identities, services, and repositories.
- Use TLS for network communications where applicable; do not disable certificate verification.
- Keep dependencies supported where feasible, monitor security advisories, and test updates before rollout.
- Avoid sensitive values in logs and error responses. Rotate and revoke exposed secrets promptly.

### Standard (includes Basic)
- Use established authentication protocols and server-side authorization for each protected resource/action; do not rely on UI-only access checks.
- Use safe session/token handling, appropriate CSRF protections for cookie-authenticated browser actions, and secure cookie settings where applicable.
- Enable dependency vulnerability checks and secret scanning where supported; use CI security checks appropriate to the repository.
- Use structured security-relevant logs with access controls and retention, avoiding credentials, tokens, and unnecessary personal data.
- Use secure, configurable defaults for session timeouts, request limits, and other operational controls; validate configuration on startup.
- Handle exceptions centrally where appropriate; return sanitized client errors while preserving diagnostic details in protected logs.
- Keep production credentials separate from code and build artifacts. Prefer short-lived credentials/OIDC for supported CI deployments.

### High (includes Standard)
- Perform explicit threat modeling and review privileged operations, sensitive data flows, and trust boundaries.
- Apply stronger access control, audit trails for security-sensitive actions, and monitoring/alerting with defined response ownership.
- Implement rate limiting, abuse prevention, and layered protections appropriate to the threat model.
- Manage encryption keys and certificates through approved stores with access controls, rotation, and recovery plans.
- Consider independent security review, penetration testing, and incident-response exercises proportionate to risk.

## Configuration-driven behavior
Security-related operational values must have documented, sensible defaults and be configurable per environment/service without source edits. Validate ranges and fail safely on invalid critical settings. Do not make essential authorization, input validation, certificate verification, or secret protection casually disableable through a feature flag. Keep sensitive configuration out of committed files.

## GitHub and supply chain
For team repositories, follow the agreed PR/review workflow. Solo projects may allow direct commits, but retain appropriate automated tests and security checks. Review dependency updates rather than requiring untested automatic upgrades. A secret accidentally committed must be revoked/rotated; deleting the commit alone does not make it safe.

## Expected output
Identify the chosen profile and rationale, applicable controls, concrete implementation guidance, exceptions, verification steps, and remaining risks. Do not claim compliance or security solely from a checklist. All documentation, examples, code, and comments must be in English.
