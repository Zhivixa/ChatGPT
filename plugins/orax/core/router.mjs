import {coreCapabilities, moduleCatalog, scopes} from "./registry.mjs";
// Pure planning: not a permission check, tool invocation or persistence operation.
export function planRoute({scope, modules = []} = {}) {
  if (!scopes.includes(scope)) throw new Error("Unknown or unresolved scope");
  if (!Array.isArray(modules) || modules.some(m => !moduleCatalog.includes(m))) throw new Error("Unknown module");
  const selected = [...new Set(modules)];
  if (scope === "registered-workspace" && !selected.includes("all-in-one-workspace")) selected.unshift("all-in-one-workspace");
  if (scope !== "registered-workspace" && selected.includes("all-in-one-workspace")) throw new Error("Resolve registered Workspace scope first");
  return {core: coreCapabilities[scope === "conversation" ? 0 : 1], scope, modules: selected,
    authority: scope === "conversation" ? "configured-private-context" : "verified-project-native",
    requiresWorkspacePolicy: scope === "registered-workspace", requiresIdentityAndAccessVerification: true,
    requiresExplicitCheckpointAuthorization: true, executionAuthorized: false};
}
