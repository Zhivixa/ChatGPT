import {coreCapabilities, moduleCatalog, moduleEntries, scopes} from "./registry.mjs";
import {planPersistence} from "./persistence.mjs";
// Pure planning: not a permission check, tool invocation or persistence operation.
export function planRoute({scope, modules = [], persistence = "unconfigured"} = {}) {
  if (!scopes.includes(scope)) throw new Error("Unknown or unresolved scope");
  if (!Array.isArray(modules) || modules.some(m => !moduleCatalog.includes(m))) throw new Error("Unknown module");
  const selected = [...new Set(modules)];
  if (scope === "registered-workspace") {
    const index = selected.indexOf("all-in-one-workspace");
    if (index !== -1) selected.splice(index, 1);
    selected.unshift("all-in-one-workspace");
  }
  if (scope !== "registered-workspace" && selected.includes("all-in-one-workspace")) throw new Error("Resolve registered Workspace scope first");
  return {core: coreCapabilities[0], scope, modules: selected,
    entrySkills: selected.map(id => moduleEntries[id]),
    guidanceAuthority: scope === "registered-workspace" ? "organization-approved-snapshot" : "bundled-domain-guidance",
    authority: scope === "conversation" ? (persistence === "enabled" ? "configured-private-context" : "available-host-context") : "verified-project-native",
    persistence: planPersistence(persistence), projectNativeEligible: scope !== "conversation",
    requiresWorkspacePolicy: scope === "registered-workspace", requiresIdentityAndAccessVerification: true,
    requiresExplicitCheckpointAuthorization: true, executionAuthorized: false};
}
