import test from "node:test";
import assert from "node:assert/strict";
import {planRoute} from "./router.mjs";
test("conversation independent of domain modules",()=>{const p=planRoute({scope:"conversation"});assert.equal(p.core,"chat-continuity");assert.deepEqual(p.modules,[]);assert.equal(p.executionAuthorized,false);});
test("standalone modules compose without Workspace",()=>{const p=planRoute({scope:"standalone-project",modules:["software-development","project-management","documentation","software-development"]});assert.deepEqual(p.modules,["software-development","project-management","documentation"]);assert.equal(p.requiresWorkspacePolicy,false);assert.equal(p.requiresExplicitCheckpointAuthorization,true);});
test("registered Workspace policy mandatory",()=>{const p=planRoute({scope:"registered-workspace",modules:["software-development"]});assert.deepEqual(p.modules,["all-in-one-workspace","software-development"]);assert.equal(p.requiresWorkspacePolicy,true);assert.equal(p.executionAuthorized,false);});
test("unknown and ambiguous scope fail closed",()=>{for(const x of [{scope:"unknown"},{scope:"conversation",modules:["unknown"]},{scope:"standalone-project",modules:["all-in-one-workspace"]},{scope:"conversation",modules:"documentation"}])assert.throws(()=>planRoute(x));});
