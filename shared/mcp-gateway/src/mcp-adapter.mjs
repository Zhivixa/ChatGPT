// Dependency injection keeps the reusable library independent of the hosting runtime.
export function createPublicMcpFactory({McpServer, name, version, gateway}) {
  if (typeof McpServer!=="function" || typeof gateway?.listPublic!=="function" ||
      typeof gateway?.invoke!=="function") throw new TypeError("Invalid MCP adapter");
  return () => {
    const server = new McpServer({name,version});
    for (const tool of gateway.listPublic()) {
      server.registerTool(tool.name,{description:tool.description,inputSchema:tool.input,
        annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true}},
        async input=>gateway.invoke(tool.name,input));
    }
    return server;
  };
}
