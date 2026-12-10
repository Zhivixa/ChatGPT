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

// Fixed publisher endpoints only. Never accept an arbitrary URL or token.
const API_SOURCE = "https://api.github.com/repos/Zhivixa/ChatGPT/contents/";

class ReleaseError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = "ReleaseError";
  }
}

async function fetchJson(url: string, accept: string, stage: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    let response: Response;
    try {
      response = await fetch(url, {
        redirect: "error",
        headers: { Accept: accept, "User-Agent": "Zhivixa-Plugin-Services/1.0.1" },
        signal: controller.signal
      });
    } catch {
      throw new ReleaseError(stage + "_NETWORK");
    }
    if (!response.ok) throw new ReleaseError(stage + "_HTTP_" + response.status);
    let body: string;
    try {
      body = await response.text();
    } catch {
      throw new ReleaseError(stage + "_BODY");
    }
    if (body.length > 256_000) throw new ReleaseError(stage + "_SIZE");
    try {
      return JSON.parse(body);
    } catch {
      throw new ReleaseError(stage + "_JSON");
    }
  } finally {
    clearTimeout(timer);
  }
}

async function readJson(path: string): Promise<unknown> {
  const slash = path.indexOf("/");
  const ref = path.slice(0, slash);
  const file = path.slice(slash + 1);
  const stage = file === "releases.json" ? "CATALOG" : "MANIFEST";
  let primaryCode = stage + "_RAW_UNKNOWN";
  try {
    return await fetchJson(SOURCE + path, "application/json", stage + "_RAW");
  } catch (error) {
    if (error instanceof ReleaseError) primaryCode = error.code;
  }
  // Anonymous GitHub Contents API fallback. No authorization header or private access.
  try {
    return await fetchJson(
      API_SOURCE + file + "?ref=" + encodeURIComponent(ref),
      "application/vnd.github.raw+json",
      stage + "_API"
    );
  } catch (error) {
    const fallbackCode = error instanceof ReleaseError ? error.code : stage + "_API_UNKNOWN";
    throw new ReleaseError(primaryCode + " / " + fallbackCode);
  }
}

async function getCatalog() {
  const result = catalogSchema.safeParse(await readJson("main/releases.json"));
  if (!result.success) throw new ReleaseError("CATALOG_SCHEMA");
  const catalog = result.data;
  if (new Set(catalog.plugins.map(p => p.id)).size !== catalog.plugins.length)
    throw new ReleaseError("CATALOG_DUPLICATE_ID");
  return catalog.plugins;
}

async function findRelease(id: string) {
  const release = (await getCatalog()).find(p => p.id === id);
  if (!release) throw new ReleaseError("PLUGIN_NOT_FOUND");
  const result = z.object({name: pluginId, version}).safeParse(
    await readJson(release.source_commit + "/plugins/" + release.id + "/plugin.json")
  );
  if (!result.success) throw new ReleaseError("MANIFEST_SCHEMA");
  if (result.data.name !== release.id || result.data.version !== release.version)
    throw new ReleaseError("MANIFEST_MISMATCH");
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
  const server = new McpServer({ name: "Zhivixa Plugin Services", version: "1.0.1" });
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
      return Response.json({ service: "Zhivixa Plugin Services", status: "online", version: "1.0.1" });
    }
    if (path === "/mcp") return handler(request, env, ctx);
    return new Response("Not found", { status: 404 });
  }
};
