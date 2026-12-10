import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

import snapshot from "./release-snapshot.json";

const version = z.string().regex(/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/);
const pluginId = z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const catalog = z.object({
  schema_version: z.literal(1),
  source_commit: z.string().regex(/^[a-f0-9]{40}$/),
  plugins: z.array(z.object({
    id: pluginId, name: z.string(), version,
    status: z.literal("release-ready"),
    source_commit: z.string().regex(/^[a-f0-9]{40}$/),
    release_notes: z.array(z.string())
  }))
}).parse(snapshot);

class ReleaseError extends Error {
  constructor(public readonly code: string) { super(code); }
}
function getCatalog() { return catalog.plugins; }
function findRelease(id: string) {
  const release = getCatalog().find(p => p.id === id);
  if (!release) throw new ReleaseError("PLUGIN_NOT_FOUND");
  return release;
}

function compareVersions(a: string, b: string) {
  const left = a.split(".").map(Number), right = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (left[i] !== right[i]) return Math.sign(left[i] - right[i]);
  }
  return 0;
}

const annotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true
};

async function respond(action: () => Promise<unknown>) {
  try {
    return { content: [{ type: "text" as const, text: JSON.stringify(await action()) }] };
  } catch (error) {
    // Only fixed diagnostic codes, never request arguments or upstream bodies.
    const code = error instanceof ReleaseError ? error.code : "INTERNAL_ERROR";
    console.warn("release_lookup_failed", code);
    return {
      isError: true,
      content: [{ type: "text" as const, text:
        "Could not verify the requested public release. Diagnostic: " + code +
        ". Update status is unknown." }]
    };
  }
}

function createServer() {
  const server = new McpServer({ name: "Zhivixa Plugin Services", version: "1.0.2" });
  server.registerTool("get_plugin_catalog", {
    description: "Read the public Zhivixa source release catalog. This is not the user's installed plugin inventory or evidence of Marketplace publication.",
    inputSchema: z.object({}), annotations
  }, async () => respond(async () => ({ source: "GitHub deployment snapshot", catalog_commit: catalog.source_commit, releases: getCatalog() })));

  server.registerTool("check_for_updates", {
    description: "Compare a supplied installed version with the latest verified release in the deployed public source catalog. Does not inspect installed plugins or install updates.",
    inputSchema: z.object({ plugin_id: pluginId, installed_version: version }), annotations
  }, async ({ plugin_id, installed_version }) => respond(async () => {
    const release = await findRelease(plugin_id);
    return {
      plugin: release.name, plugin_id, installed_version,
      latest_version: release.version,
      catalog_commit: catalog.source_commit,
      version_basis: "latest verified release in deployed catalog",
      update_available: compareVersions(release.version, installed_version) > 0,
      source_commit: release.source_commit,
      release_notes: release.release_notes
    };
  }));

  server.registerTool("get_release_notes", {
    description: "Read release notes verified against the pinned source manifest during deployment.",
    inputSchema: z.object({ plugin_id: pluginId }), annotations
  }, async ({ plugin_id }) => respond(async () => findRelease(plugin_id)));
  return server;
}

const handler = createMcpHandler(createServer);

export default {
  async fetch(request: Request, env: { OPENAI_APPS_CHALLENGE?: string }, ctx: ExecutionContext) {
    const path = new URL(request.url).pathname;
    if (request.method === "GET" && path === "/.well-known/openai-apps-challenge") {
      return new Response(env.OPENAI_APPS_CHALLENGE || "Not configured", {
        status: env.OPENAI_APPS_CHALLENGE ? 200 : 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    if (request.method === "GET" && (path === "/" || path === "/health")) {
      return Response.json({ service: "Zhivixa Plugin Services", status: "online", version: "1.0.2" });
    }
    if (path === "/mcp") return handler(request, env, ctx);
    return new Response("Not found", { status: 404 });
  }
};
