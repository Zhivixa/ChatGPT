export const coreCapabilities = Object.freeze(["unified-continuity"]);
export const moduleEntries = Object.freeze({
  "all-in-one-workspace": "orax-workspace",
  "project-management": "orax-project-management",
  "software-development": "orax-software-development",
  "infrastructure-it": "orax-infrastructure-it",
  "research-analysis": "orax-research-analysis",
  "documentation": "orax-documentation"
});
export const moduleCatalog = Object.freeze(Object.keys(moduleEntries));
export const scopes = Object.freeze(["conversation", "standalone-project", "registered-workspace"]);
