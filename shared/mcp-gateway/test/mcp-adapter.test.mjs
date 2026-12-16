import test from "node:test";
import assert from "node:assert/strict";
import {createGateway} from "../src/index.mjs";
import {createPublicMcpFactory} from "../src/mcp-adapter.mjs";
class MockServer {
  constructor(meta){this.meta=meta;this.tools=[]}
  registerTool(name,options,run){this.tools.push({name,options,run})}
}
test("adapter registers only public tools and dispatches through validation",async()=>{
  const schema={parse(v){if(typeof v?.id!=="string")throw Error();return {id:v.id}}};
  const tool={description:"Read",readOnly:true,input:schema,output:schema,run:async v=>v};
  const gateway=createGateway({tools:[{...tool,name:"public_read",access:"public"},{...tool,name:"private_read",access:"protected"}]});
  const factory=createPublicMcpFactory({McpServer:MockServer,name:"Test",version:"0.1.0",gateway});
  const a=factory(),b=factory();
  assert.notEqual(a,b);assert.deepEqual(a.tools.map(t=>t.name),["public_read"]);
  assert.equal(a.tools[0].options.annotations.readOnlyHint,true);
  assert.equal((await a.tools[0].run({})).content[0].text,"INVALID_INPUT");
  assert.equal(JSON.parse((await a.tools[0].run({id:"ok"})).content[0].text).id,"ok");
});
