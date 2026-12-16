// Pure planning only: not authorization, access verification, or storage I/O.
export const persistenceStates = Object.freeze(["unconfigured", "disabled", "enabled", "manual"]);
export function planPersistence(state = "unconfigured") {
  if (!persistenceStates.includes(state)) throw new Error("Unknown persistence state");
  const connected = state === "enabled";
  return {
    state,
    personalReadEligible: connected,
    personalWriteEligible: connected,
    personalFallbackEligible: connected,
    manualExportEligible: state === "manual",
    requiresVerifiedPrivateRoot: connected,
    requiresExplicitSaveAuthorization: true,
    executionAuthorized: false
  };
}
