import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { verifyRelease } from "./verify-release.mjs";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const git = (...args) => execFileSync("git", args, {
  cwd: root, encoding: "utf8", timeout: 45000, maxBuffer: 1024 * 1024
}).trim();
const version = z.string().regex(/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/);
const id = z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const sha = z.string().regex(/^[a-f0-9]{40}$/);
const schema = z.object({
  schema_version: z.literal(1),
  plugins: z.array(z.object({
    id, name: z.string().min(1).max(120), version,
    status: z.literal("release-ready"), source_commit: sha,
    source_path: z.string(),
    release_notes: z.array(z.string().max(2000)).max(30),
    archive_path: z.string(), archive_url: z.string().url(),
    archive_sha256: z.string().regex(/^[a-f0-9]{64}$/),
    archive_size_bytes: z.number().int().positive()
  })).max(100)
});
const catalog = schema.parse(JSON.parse(readFileSync(new URL("../../../releases.json", import.meta.url), "utf8")));
const packageIndex = JSON.parse(readFileSync(new URL("../../../packages/index.json", import.meta.url), "utf8"));
if (packageIndex.schema_version !== 1 || !Array.isArray(packageIndex.plugins)) throw Error("Invalid package index");
const seen = new Set();
for (const p of catalog.plugins) {
  if (seen.has(p.id) || p.source_path !== "plugins/" + p.id) throw Error("Invalid or duplicate catalog entry");
  seen.add(p.id);
  const object = p.source_commit + ":" + p.source_path + "/plugin.json";
  let raw;
  try { raw = git("show", object); }
  catch {
    // Workers Builds may clone only the current commit. Fetch the exact public release commit.
    git("fetch", "--no-tags", "--depth=1", "https://github.com/Zhivixa/ChatGPT.git", p.source_commit);
    raw = git("show", object);
  }
  const manifest = z.object({name:id,version}).parse(JSON.parse(raw));
  if (manifest.name !== p.id || manifest.version !== p.version) throw Error("Pinned manifest mismatch: " + p.id);
  // All archive bytes must match the exact pinned source, including hidden files/assets.
  const paths = git("ls-tree","-r","--name-only",p.source_commit,"--",p.source_path).split("\n").filter(Boolean);
  const sourceFiles = new Map(paths.map(path => [path.slice(p.source_path.length+1), execFileSync("git",["show",p.source_commit+":"+path],{cwd:root,timeout:45000,maxBuffer:32*1024*1024})]));
  const archive = readFileSync(new URL("../../../"+p.archive_path,import.meta.url));
  const sidecar = readFileSync(new URL("../../../"+p.archive_path+".sha256",import.meta.url),"utf8");
  verifyRelease({release:p,packageEntries:packageIndex.plugins,archive,sidecar,sourceFiles});
}
const snapshot = { ...catalog, source_commit: sha.parse(git("rev-parse","HEAD")) };
writeFileSync(new URL("../src/release-snapshot.json", import.meta.url), JSON.stringify(snapshot,null,2)+"\n");
console.log("Verified and bundled " + catalog.plugins.length + " public release(s) from " + snapshot.source_commit);
