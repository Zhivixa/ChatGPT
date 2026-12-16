import { McpServer } from "@modelcontextprotocol/server";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";
import { makeGateway, UPDATE_ENDPOINT } from "./public-tools.mjs";

async function checkUpdate(args: {plugin_id:string;installed_version:string}) {
  const client = new Client({name:"orax-update-bridge",version:"0.1.0"});
  const signal = AbortSignal.timeout(10000);
  try {
    await client.connect(new StreamableHTTPClientTransport(new URL(UPDATE_ENDPOINT), {requestInit:{signal,redirect:"error"}}));
    const result = await client.callTool({name:"check_for_updates",arguments:args});
    if (result.isError) throw Error("UPDATE_UNKNOWN");
    const content = result.content;
    if (!Array.isArray(content) || content.length!==1 || content[0].type!=="text") throw Error("UPDATE_UNKNOWN");
    if (typeof content[0].text !== "string" || content[0].text.length > 65536) throw Error("UPDATE_UNKNOWN");
    const data = JSON.parse(content[0].text);
    if (data?.plugin_id !== "orax" || data?.installed_version !== args.installed_version) throw Error("UPDATE_UNKNOWN");
    return data;
  } finally { await client.close(); }
}
function createServer() {
  const gateway = makeGateway(z,checkUpdate);
  const server = new McpServer({name:"ORAX Gateway",version:"0.1.0"});
  for (const tool of gateway.listPublic()) {
    server.registerTool(tool.name,{description:tool.description,inputSchema:tool.input,
      annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true}},
      async input=>gateway.invoke(tool.name,input));
  }
  return server;
}
const handler = createMcpHandler(createServer);
export default {
  async fetch(request:Request,env:{OPENAI_APPS_CHALLENGE?:string},ctx:ExecutionContext) {
    const path = new URL(request.url).pathname;
    if (request.method==="GET" && path==="/health") return Response.json({service:"ORAX Gateway",version:"0.1.0",privateOperations:false},{headers:{"Cache-Control":"no-store"}});
    if (request.method==="GET" && path==="/.well-known/openai-apps-challenge") return new Response(env.OPENAI_APPS_CHALLENGE || "Not configured",{status:env.OPENAI_APPS_CHALLENGE?200:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
    if (path==="/mcp") return handler(request,env,ctx);
    return new Response("Not found",{status:404});
  }
};
