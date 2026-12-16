import test from "node:test";
import assert from "node:assert/strict";
import {planRoute} from "./router.mjs";
test("conversation independent of domain modules",()=>{const p=planRoute({scope:"conversation"});assert.equal(p.core,"unified-continuity");assert.deepEqual(p.modules,[]);assert.equal(p.executionAuthorized,false);});
test("standalone modules compose without Workspace",()=>{const p=planRoute({scope:"standalone-project",modules:["software-development","project-management","documentation","software-development"]});assert.deepEqual(p.modules,["software-development","project-management","documentation"]);assert.equal(p.requiresWorkspacePolicy,false);assert.equal(p.requiresExplicitCheckpointAuthorization,true);});
test("registered Workspace policy mandatory",()=>{const p=planRoute({scope:"registered-workspace",modules:["software-development"]});assert.deepEqual(p.modules,["all-in-one-workspace","software-development"]);assert.equal(p.requiresWorkspacePolicy,true);assert.equal(p.executionAuthorized,false);});
test("unknown and ambiguous scope fail closed",()=>{for(const x of [{scope:"unknown"},{scope:"conversation",modules:["unknown"]},{scope:"standalone-project",modules:["all-in-one-workspace"]},{scope:"conversation",modules:"documentation"}])assert.throws(()=>planRoute(x));});

test("all scopes share one continuity core",()=>{for(const scope of ["conversation","standalone-project","registered-workspace"])assert.equal(planRoute({scope}).core,"unified-continuity");});
test("default and disabled personal persistence never authorize reads, writes or fallback",()=>{for(const persistence of ["unconfigured","disabled","manual"]){const p=planRoute({scope:"conversation",persistence});assert.equal(p.persistence.personalReadEligible,false);assert.equal(p.persistence.personalWriteEligible,false);assert.equal(p.persistence.personalFallbackEligible,false);assert.equal(p.authority,"available-host-context");assert.equal(p.persistence.executionAuthorized,false);}});
test("enabled persistence only plans access and needs verification and save consent",()=>{const p=planRoute({scope:"conversation",persistence:"enabled"});assert.equal(p.persistence.personalReadEligible,true);assert.equal(p.persistence.requiresVerifiedPrivateRoot,true);assert.equal(p.persistence.requiresExplicitSaveAuthorization,true);assert.equal(p.executionAuthorized,false);});
test("disabled personal storage does not block project-native planning or remove Workspace gate",()=>{for(const scope of ["standalone-project","registered-workspace"]){const p=planRoute({scope,persistence:"disabled"});assert.equal(p.authority,"verified-project-native");assert.equal(p.projectNativeEligible,true);assert.equal(p.requiresWorkspacePolicy,scope==="registered-workspace");assert.equal(p.persistence.personalWriteEligible,false);}});
test("unknown persistence preference fails closed",()=>assert.throws(()=>planRoute({scope:"conversation",persistence:"yes"})));
test("manual export is only user-managed",()=>{const p=planRoute({scope:"conversation",persistence:"manual"});assert.equal(p.persistence.manualExportEligible,true);assert.equal(p.persistence.personalWriteEligible,false);});

test("every module resolves a unique bundled entry", async () => {
  const {moduleEntries, moduleCatalog} = await import("./registry.mjs");
  assert.equal(new Set(Object.values(moduleEntries)).size, moduleCatalog.length);
  for (const module of moduleCatalog.filter(m=>m!=="all-in-one-workspace")) {
    const p=planRoute({scope:"standalone-project",modules:[module]});
    assert.deepEqual(p.entrySkills,[moduleEntries[module]]);
    assert.equal(p.guidanceAuthority,"bundled-domain-guidance");
    assert.equal(p.executionAuthorized,false);
  }
});
test("registered routes always put organization loader first even when listed later",()=>{
  const p=planRoute({scope:"registered-workspace",modules:["software-development","all-in-one-workspace","project-management"]});
  assert.deepEqual(p.modules,["all-in-one-workspace","software-development","project-management"]);
  assert.equal(p.entrySkills[0],"orax-workspace");
  assert.equal(p.guidanceAuthority,"organization-approved-snapshot");
  assert.equal(p.executionAuthorized,false);
});
