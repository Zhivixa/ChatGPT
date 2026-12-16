import { McpServer } from "@modelcontextprotocol/server";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";
import { makeGateway } from "./public-tools.mjs";
import {createPublicMcpFactory} from "../../../shared/mcp-gateway/src/mcp-adapter.mjs";
import {createUpdateBridge} from "../../../shared/mcp-gateway/src/update-bridge.mjs";

const lookupUpdate = createUpdateBridge({
  pluginId:"orax",
  createClient:async (url:string)=>{
    const client = new Client({name:"orax-update-bridge",version:"0.1.0"});
    try {
      await client.connect(new StreamableHTTPClientTransport(new URL(url), {requestInit:{signal:AbortSignal.timeout(10000),redirect:"error"}}));
      return client;
    } catch (error) { try { await client.close(); } catch {} throw error; }
  }
});
const gateway = makeGateway(z,({installed_version}:{installed_version:string})=>lookupUpdate(installed_version));
const createServer = createPublicMcpFactory({McpServer,name:"ORAX Gateway",version:"0.1.0",gateway});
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
