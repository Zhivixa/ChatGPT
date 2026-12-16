import test from "node:test";
import assert from "node:assert/strict";
import { beginSetup, confirmSetupChoice } from "./setup.mjs";

test("recommended selection does not enable persistence", () => {
  assert.deepEqual(beginSetup(), {state:"unconfigured", selection:"enabled",
    next:"confirm-selection", providerAccessAuthorized:false, checkpointSaveAuthorized:false});
});
test("Continue with enabled only starts provider setup", () => {
  const result = confirmSetupChoice({selection:"enabled", confirmed:true});
  assert.equal(result.next, "select-and-verify-provider");
  assert.equal(result.state, "unconfigured");
  assert.equal(result.providerAccessAuthorized, false);
  assert.equal(result.checkpointSaveAuthorized, false);
});
test("Continue with disabled skips provider setup", () => {
  const result = confirmSetupChoice({selection:"disabled", confirmed:true});
  assert.equal(result.next, "confirm-disabled-configuration");
  assert.equal(result.state, "unconfigured");
  assert.equal(result.providerAccessAuthorized, false);
});
test("selection alone is not confirmation, including truthy strings", () => {
  for (const selection of ["enabled","disabled"]) {
    for (const confirmed of [false, undefined, "true", 1]) {
      const result = confirmSetupChoice({selection, confirmed});
      assert.equal(result.next, "confirm-selection");
      assert.equal(result.providerAccessAuthorized, false);
    }
  }
});
test("existing preferences remain unchanged", () => {
  for (const state of ["enabled","disabled","manual"]) {
    assert.deepEqual(confirmSetupChoice({state, selection:"enabled", confirmed:true}), beginSetup(state));
    assert.equal(beginSetup(state).selection, null);
  }
});
test("invalid choice or state fails closed", () => {
  assert.throws(() => confirmSetupChoice({selection:"other", confirmed:true}));
  assert.throws(() => beginSetup("other"));
});
