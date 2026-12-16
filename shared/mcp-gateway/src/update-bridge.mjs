import {GatewayError} from "./index.mjs";
export const UPDATE_ENDPOINT = "https://plugin-services.zhivixa.workers.dev/mcp";
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION = /^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/;
const sha = v=>typeof v==="string" && /^[a-f0-9]{40}$/.test(v);
function newer(a,b) {
  const x=a.split(".").map(Number),y=b.split(".").map(Number);
  for(let i=0;i<3;i++) if(x[i]!==y[i]) return x[i]>y[i];
  return false;
}
// Plugin identity is trusted build configuration, never a tool argument.
export function createUpdateBridge({pluginId,createClient}) {
  if(typeof pluginId!=="string" || pluginId.length>100 || !ID.test(pluginId) || typeof createClient!=="function") throw new TypeError("Invalid update bridge");
  return async installedVersion=>{
    if(typeof installedVersion!=="string" || !VERSION.test(installedVersion)) throw new GatewayError("INVALID_INPUT");
    let client;
    try {
      client=await createClient(UPDATE_ENDPOINT);
      const result=await client.callTool({name:"check_for_updates",arguments:{plugin_id:pluginId,installed_version:installedVersion}});
      if(result?.isError || !Array.isArray(result?.content) || result.content.length!==1 || result.content[0]?.type!=="text" || typeof result.content[0].text!=="string" || result.content[0].text.length>65536) throw Error();
      const r=JSON.parse(result.content[0].text);
      if(r.plugin_id!==pluginId || r.installed_version!==installedVersion || typeof r.latest_version!=="string" || !VERSION.test(r.latest_version) || !sha(r.catalog_commit) || !sha(r.source_commit) || r.update_available!==newer(r.latest_version,installedVersion) || !Array.isArray(r.release_notes) || r.release_notes.length>40 || r.release_notes.some(v=>typeof v!=="string"||v.length>4000)) throw Error();
      return {plugin_id:pluginId,installed_version:installedVersion,latest_version:r.latest_version,update_available:r.update_available,catalog_commit:r.catalog_commit,source_commit:r.source_commit,release_notes:r.release_notes};
    } catch { throw new GatewayError("UNAVAILABLE"); }
    finally { if(client) { try { await client.close(); } catch {} } }
  };
}
