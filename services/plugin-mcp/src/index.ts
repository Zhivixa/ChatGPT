import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const SOURCE = "https://raw.githubusercontent.com/Zhivixa/ChatGPT/";
const version = z.string().regex(/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/);
const pluginId = z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const releaseSchema = z.object({
  id: pluginId,
  name: z.string().min(1).max(120),
  version,
  status: z.literal("release-ready"),
  source_commit: z.string().regex(/^[a-f0-9]{40}$/),
  release_notes: z.array(z.string().max(2000)).max(30)
});
const catalogSchema = z.object({
  schema_version: z.literal(1),
  plugins: z.array(releaseSchema).max(100)
});

async function readJson(path: string): Promise<unknown> {
  const response = await fetch(SOURCE + path, {
    redirect: "error",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error("Public release data is unavailable.");
  const body = await response.text();
  if (body.length > 256_000) throw new Error("Release data exceeds the size limit.");
  return JSON.parse(body);
}

async function getCatalog() {
  const catalog = catalogSchema.parse(await readJson("main/releases.json"));
  if (new Set(catalog.plugins.map(p => p.id)).size !== catalog.plugins.length)
    throw new Error("Duplicate plugin identifiers in catalog.");
  return catalog.plugins;
}

async function findRelease(id: string) {
  const release = (await getCatalog()).find(p => p.id === id);
  if (!release) throw new Error("No released plugin matches that identifier.");
  const manifest = z.object({name: pluginId, version}).parse(
    await readJson(release.source_commit + "/plugins/" + release.id + "/plugin.json")
  );
  if (manifest.name !== release.id || manifest.version !== release.version)
    throw new Error("Pinned release manifest does not match the catalog.");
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
    // No request data, user context, or upstream response body is logged.
    return {
      isError: true,
      content: [{ type: "text" as const, text:
        "Could not verify the requested public release. Check the plugin identifier or try again later. Update status is unknown." }]
    };
  }
}

function createServer() {
  const server = new McpServer({ name: "Zhivixa Plugin Services", version: "1.0.0" });
  server.registerTool("get_plugin_catalog", {
    description: "Read the public Zhivixa source release catalog. This is not the user's installed plugin inventory or evidence of Marketplace publication.",
    inputSchema: z.object({}), annotations
  }, async () => respond(async () => ({ source: "GitHub", releases: await getCatalog() })));

  server.registerTool("check_for_updates", {
    description: "Compare a supplied installed version with the latest verified public source release. Does not inspect installed plugins or install updates.",
    inputSchema: z.object({ plugin_id: pluginId, installed_version: version }), annotations
  }, async ({ plugin_id, installed_version }) => respond(async () => {
    const release = await findRelease(plugin_id);
    return {
      plugin: release.name, plugin_id, installed_version,
      latest_version: release.version,
      update_available: compareVersions(release.version, installed_version) > 0,
      source_commit: release.source_commit,
      release_notes: release.release_notes
    };
  }));

  server.registerTool("get_release_notes", {
    description: "Read the release notes for a plugin after checking its pinned source manifest.",
    inputSchema: z.object({ plugin_id: pluginId }), annotations
  }, async ({ plugin_id }) => respond(() => findRelease(plugin_id)));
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
      return Response.json({ service: "Zhivixa Plugin Services", status: "online", version: "1.0.0" });
    }
    if (path === "/mcp") return handler(request, env, ctx);
    return new Response("Not found", { status: 404 });
  }
};
