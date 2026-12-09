---
name: configuration-environment-management
description: Separate changeable operational settings from code while keeping genuine code constants simple; support optional external business reference data.
---
# Configuration & Environment Management
## Default rule
Externalize values likely to change between environments or independently of a code release, such as connection strings, timeouts, retry policies, log levels, cache settings, endpoints and operational limits. Do not externalize every constant or literal indiscriminately.
Keep genuine algorithmic constants and stable implementation invariants in code unless a project-specific need justifies externalization.
## .NET approach
Use appsettings.json, environment-specific configuration, environment variables, and Microsoft.Extensions.Options with startup validation as appropriate. Document precedence and secure defaults. Never commit production secrets; use secret managers or equivalent secure injection.
## Business reference data
Some values, such as postal rates or tariff schedules, remain fixed for a period but change over time. When needed, propose external JSON, a database, or another appropriate source rather than hardcoding them. Consider effective dates, versions, audit history and validation only when the business requirements justify them. Do not impose database storage or a generic configuration framework by default.
## Change control
Explain configuration source, validation, defaults, security, reload/restart behavior and operational implications. Request approval before introducing a new major configuration architecture.
## Output
Provide example keys, typed options, validation and environment-specific deployment guidance. Use English for code and documentation.
