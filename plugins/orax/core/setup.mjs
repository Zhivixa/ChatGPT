// Pure setup UX planning; no connector discovery, storage I/O or consent persistence.
import { persistenceStates } from "./persistence.mjs";
const choices = Object.freeze(["enabled", "disabled"]);

export function beginSetup(state = "unconfigured") {
  if (!persistenceStates.includes(state)) throw new Error("Unknown persistence state");
  return Object.freeze({
    state,
    selection: state === "unconfigured" ? "enabled" : null,
    next: state === "unconfigured" ? "confirm-selection" : "preserve-existing",
    providerAccessAuthorized: false,
    checkpointSaveAuthorized: false
  });
}

export function confirmSetupChoice({ state = "unconfigured", selection, confirmed = false } = {}) {
  if (!persistenceStates.includes(state)) throw new Error("Unknown persistence state");
  if (state !== "unconfigured") return beginSetup(state);
  if (!choices.includes(selection)) throw new Error("Unknown setup choice");
  return Object.freeze({
    state,
    selection,
    next: confirmed === true
      ? (selection === "enabled" ? "select-and-verify-provider" : "confirm-disabled-configuration")
      : "confirm-selection",
    providerAccessAuthorized: false,
    checkpointSaveAuthorized: false
  });
}
