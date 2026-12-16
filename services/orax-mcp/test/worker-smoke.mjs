// Local Worker only. No private data, credentials or production deployment.
import assert from "node:assert/strict";
import {Client,StreamableHTTPClientTransport} from "@modelcontextprotocol/client";
const base="http://127.0.0.1:8787";
let ready=false;
for(let i=0;i<40;i++){
  try {const r=await fetch(base+"/health",{signal:AbortSignal.timeout(1000)});if(r.ok){assert.equal((await r.json()).privateOperations,false);ready=true;break}}catch{}
  await new Promise(r=>setTimeout(r,500));
}
assert.equal(ready,true,"Local Worker health check failed");
assert.equal((await fetch(base+"/unknown")).status,404);
assert.equal((await fetch(base+"/.well-known/openai-apps-challenge")).status,404);
const client=new Client({name:"orax-local-smoke",version:"0.1.0"});
try{
 await client.connect(new StreamableHTTPClientTransport(new URL(base+"/mcp"),{requestInit:{signal:AbortSignal.timeout(10000)}}));
 const {tools}=await client.listTools();
 assert.deepEqual(tools.map(t=>t.name).sort(),["check_orax_updates","get_orax_capabilities","plan_orax_route"]);
 const result=await client.callTool({name:"get_orax_capabilities",arguments:{}});
 assert.equal(result.isError??false,false);
 const capabilities=JSON.parse(result.content[0].text);
 assert.equal(capabilities.modules.length,6);assert.equal(capabilities.privateOperations,false);
 const route=await client.callTool({name:"plan_orax_route",arguments:{scope:"registered-workspace",modules:["software-development"]}});
 assert.equal(route.isError??false,false);
 const plan=JSON.parse(route.content[0].text);
 assert.equal(plan.entrySkills[0],"orax-workspace");assert.equal(plan.executionAuthorized,false);
 // Valid schema, invalid scope/module combination reaches the gateway.
 const invalid=await client.callTool({name:"plan_orax_route",arguments:{scope:"conversation",modules:["all-in-one-workspace"]}});
 assert.equal(invalid.isError,true);
 console.log("Local Worker smoke: health, routes, MCP discovery, capabilities, route and fail-closed passed");
}finally{await client.close()}
