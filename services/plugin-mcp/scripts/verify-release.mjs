import { createHash } from "node:crypto";
import { inflateRawSync } from "node:zlib";

export const parseVersion = (value) => {
  if (!/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.test(value)) {
    throw Error("Invalid stable SemVer: " + value);
  }
  return value.split(".").map(Number);
};
export function compareVersions(a, b) {
  const left = parseVersion(a), right = parseVersion(b);
  for (let i = 0; i < 3; i++) if (left[i] !== right[i]) return Math.sign(left[i] - right[i]);
  return 0;
}
export const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");

// Central-directory ZIP reader for regular, stored or deflated files.
// Reject duplicate entries, unsafe paths, encryption, unsupported methods and ZIP64.
export function readZip(bytes) {
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (bytes.readUInt32LE(i) === 0x06054b50 && i + 22 + bytes.readUInt16LE(i+20) === bytes.length) {
      end = i; break;
    }
  }
  if (end < 0 || bytes.readUInt16LE(end+4) || bytes.readUInt16LE(end+6)) throw Error("Invalid or multi-disk ZIP");
  const count = bytes.readUInt16LE(end+10), size = bytes.readUInt32LE(end+12), offset = bytes.readUInt32LE(end+16);
  if (count === 0xffff || count !== bytes.readUInt16LE(end+8) || offset + size !== end) throw Error("Unsupported ZIP directory");
  const files = new Map();
  let cursor = offset;
  for (let i = 0; i < count; i++) {
    if (cursor + 46 > end || bytes.readUInt32LE(cursor) !== 0x02014b50) throw Error("Invalid ZIP entry");
    const flag = bytes.readUInt16LE(cursor+8), method = bytes.readUInt16LE(cursor+10);
    const packed = bytes.readUInt32LE(cursor+20), unpacked = bytes.readUInt32LE(cursor+24);
    const nameLen = bytes.readUInt16LE(cursor+28), extraLen = bytes.readUInt16LE(cursor+30), commentLen = bytes.readUInt16LE(cursor+32);
    const local = bytes.readUInt32LE(cursor+42), next = cursor+46+nameLen+extraLen+commentLen;
    if (next > end) throw Error("Invalid ZIP name");
    const name = bytes.subarray(cursor+46,cursor+46+nameLen).toString("utf8");
    if (!name || name.startsWith("/") || name.includes("\\") || name.split("/").some(part=>part===".."||part===".") || name.includes("\0")) throw Error("Unsafe ZIP path");
    cursor = next;
    if (name.endsWith("/")) continue;
    if (files.has(name) || (flag & 1) || ![0,8].includes(method) || unpacked > 16*1024*1024) throw Error("Unsupported ZIP entry: "+name);
    if (local+30>offset || bytes.readUInt32LE(local)!==0x04034b50) throw Error("Invalid ZIP local header");
    const localNameLen=bytes.readUInt16LE(local+26), localExtraLen=bytes.readUInt16LE(local+28);
    const dataStart=local+30+localNameLen+localExtraLen;
    if (dataStart+packed>offset || bytes.subarray(local+30,local+30+localNameLen).toString("utf8")!==name) throw Error("Invalid ZIP local data");
    const data=bytes.subarray(dataStart,dataStart+packed);
    const output=method===0?data:inflateRawSync(data,{maxOutputLength:16*1024*1024});
    if(output.length!==unpacked)throw Error("ZIP size mismatch: "+name);
    files.set(name,output);
  }
  if(cursor!==end)throw Error("ZIP directory size mismatch");
  return files;
}

export function verifyRelease({ release, packageEntries, archive, sidecar, sourceFiles }) {
  const {id, version, source_commit, source_path, archive_path, archive_url, archive_sha256, archive_size_bytes}=release;
  parseVersion(version);
  const expectedPath="packages/"+id+"/"+version+"/"+id+"-"+version+".zip";
  if(archive_path!==expectedPath || archive_url!=="https://raw.githubusercontent.com/Zhivixa/ChatGPT/main/"+expectedPath)throw Error("Noncanonical package path");
  const entries=packageEntries.filter(x=>x.id===id);
  const seen=new Set();
  for(const p of entries){parseVersion(p.version);if(seen.has(p.version))throw Error("Duplicate indexed version: "+id);seen.add(p.version);if(compareVersions(p.version,version)>0)throw Error("Catalog lags package index: "+id);}
  const row=entries.find(x=>x.version===version);
  if(!row || row.status!=="approved-source-release" || row.source_commit!==source_commit || row.source_path!==source_path || row.archive_path!==archive_path || row.download_url!==archive_url || row.sha256!==archive_sha256 || row.size_bytes!==archive_size_bytes)throw Error("Catalog/index mismatch: "+id);
  if(archive.length!==archive_size_bytes || sha256(archive)!==archive_sha256 || sidecar.trim()!==archive_sha256+"  "+id+"-"+version+".zip")throw Error("Archive checksum/size mismatch: "+id);
  const files=readZip(archive);
  if(files.size!==sourceFiles.size || files.size!==row.file_count)throw Error("Package file count mismatch: "+id);
  for(const [name,body] of sourceFiles){if(!files.has(name)||!files.get(name).equals(body))throw Error("Pinned source/archive mismatch: "+name);}
  for(const name of ["plugin.json",".codex-plugin/plugin.json"]){
    if(name!== "plugin.json" && !files.has(name))continue;
    const manifest=JSON.parse(files.get(name).toString("utf8"));
    if(manifest.name!==id||manifest.version!==version)throw Error("Manifest version mismatch: "+name);
  }
  if(!files.has("CHANGELOG.md")||!files.get("CHANGELOG.md").toString("utf8").includes("## "+version))throw Error("Changelog version mismatch");
  const guide="skills/"+id+"/references/updates.md";
  if(files.has(guide)&&!files.get(guide).toString("utf8").includes("Running package version: "+version+" "))throw Error("Running version mismatch");
  return true;
}
