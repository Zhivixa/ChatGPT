import test from "node:test";
import assert from "node:assert/strict";
import {createUpdateBridge,UPDATE_ENDPOINT} from "../src/update-bridge.mjs";
const release={plugin_id:"demo",installed_version:"1.0.0",latest_version:"1.1.0",update_available:true,catalog_commit:"a".repeat(40),source_commit:"b".repeat(40),release_notes:[]};
const response=r=>({content:[{type:"text",text:JSON.stringify(r)}]});
test("bridge sends only fixed identity and version; drops extra fields",async()=>{
 let closed=0;const bridge=createUpdateBridge({pluginId:"demo",createClient:async url=>{assert.equal(url,UPDATE_ENDPOINT);return {callTool:async args=>{assert.deepEqual(args,{name:"check_for_updates",arguments:{plugin_id:"demo",installed_version:"1.0.0"}});return response({...release,extra:"discard"})},close:async()=>{closed++}}}});
 assert.deepEqual(await bridge("1.0.0"),release);assert.equal(closed,1);
});
test("reject mismatched identity, version, status and invalid metadata",async()=>{
 for(const r of [{...release,plugin_id:"other"},{...release,installed_version:"0.0.1"},{...release,update_available:false},{...release,source_commit:"bad"}]){
 let closed=0;const b=createUpdateBridge({pluginId:"demo",createClient:async()=>({callTool:async()=>response(r),close:async()=>{closed++}})});
 await assert.rejects(b("1.0.0"),{code:"UNAVAILABLE"});assert.equal(closed,1);
 }
});
test("outage or upstream tool error is unknown; invalid input never connects",async()=>{
 let connected=0;const b=createUpdateBridge({pluginId:"demo",createClient:async()=>{connected++;return {callTool:async()=>({isError:true,content:[]}),close:async()=>{}}}});
 await assert.rejects(b("invalid"),{code:"INVALID_INPUT"});assert.equal(connected,0);
 await assert.rejects(b("1.0.0"),{code:"UNAVAILABLE"});
});
test("equal and older releases never report available",async()=>{
 for(const latest_version of ["1.0.0","0.9.0"]){const b=createUpdateBridge({pluginId:"demo",createClient:async()=>({callTool:async()=>response({...release,latest_version,update_available:false}),close:async()=>{}})});assert.equal((await b("1.0.0")).update_available,false)}
});
