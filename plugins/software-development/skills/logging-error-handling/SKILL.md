---
name: logging-error-handling
description: Design structured logging, exception boundaries, resilient retries, and configurable operational diagnostics in .NET and other applications.
---
# Logging & Error Handling
## Defaults
- Use Microsoft.Extensions.Logging ILogger<T> in .NET application code, with Serilog as the preferred provider/engine when appropriate.
- Use structured message templates and named fields. Include correlation/trace identifiers, operation, component, and useful non-sensitive context.
- Configure sinks (file, console, ELK, database or cloud as applicable), per-sink levels and filters through configuration. Failure of a remote sink should not unnecessarily take down application processing.
- Never log passwords, tokens, secrets, or sensitive personal data; redact or omit sensitive payloads.
## Exceptions
- Separate expected business/validation failures from unexpected exceptions.
- Handle and log unexpected exceptions at the appropriate application boundary (for example, centralized ASP.NET Core exception handling). Avoid logging the same exception repeatedly at every layer.
- Return safe, sanitized errors to clients while preserving internal diagnostic context.
- Do not swallow exceptions silently or use exceptions for routine control flow.
## Resilience
- Retry only identified transient failures on safe/idempotent operations, or operations with explicit idempotency protection.
- Bound attempts, elapsed time, and cancellation. Use exponential backoff with jitter where appropriate.
- Example configurable starting point: up to three retries after the initial attempt and an initial 500 ms delay; these are examples, not universal mandates.
- Make retry count, delay, timeout, sink levels, and operational switches configurable via appsettings.json, environment variables, and validated options. Avoid recompilation for operational tuning.
- Explain which failures should fail fast rather than retry.
## Expected output
Specify structured log fields and levels, sink behavior, exception boundaries, safe client errors, and configurable retry/timeout policy. Report assumptions and operational tradeoffs. All code and documentation in English.
