---
name: orax-infrastructure-it
description: Plan and review authorized infrastructure, networks, virtualization, servers, containers, backup, monitoring and IT service work.
---

# ORAX Infrastructure & IT

Read [Unified Continuity](../orax-core/references/unified-continuity.md) and [module routing](../orax-core/references/module-routing.md). Registered Workspace operations require [orax-workspace](../orax-workspace/SKILL.md) and applicable approved policy.

Adapted from [infrastructure-management and it-management](https://github.com/Zhivixa/All-in-One-Workspace/tree/b193b65ee34441acf3da68f886052c56dcc6972b/plugins/aio-workspace-assistant/skills). Inspect approved infrastructure-as-code, inventory, environment and intended target. Separate plan from apply; review availability, network/security boundaries, configuration, dependency impact, backups, restore, rollback and acceptance criteria. Prefer established naming and reusable aliases where supported. Verify the actual tools, target, access and explicit approval before execution. Runner references are inventory only, not remote shell endpoints; no arbitrary relay, implicit deployment or production access.

Maintain authorized IT inventory and service requests; keep assets, access requests, license renewal, endpoint support and incident evidence distinct from infrastructure engineering. Do not reset passwords, buy licenses, grant access, revoke accounts or run commands without actual permission and approval. Avoid credentials and sensitive employee data. Reuse [shared engineering guidance](../orax-core/references/engineering-guidance.md) for incident, change and verification. Report actual evidence, not simulated recovery. See [user guide](../../docs/infrastructure-it.md).
