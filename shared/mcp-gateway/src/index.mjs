// Transport-independent gateway. Tool schemas and access checks are supplied by the trusted application.
const NAME = /^[a-z][a-z0-9_]{0,63}$/;
const CODES = new Set(["UNKNOWN_TOOL","INVALID_INPUT","UNAUTHENTICATED","FORBIDDEN","UNAVAILABLE","INVALID_OUTPUT"]);
export class GatewayError extends Error {
  constructor(code) { super(CODES.has(code) ? code : "UNAVAILABLE"); this.code = this.message; }
}
const failure = code => ({isError:true, content:[{type:"text",text:code}]});
export function createGateway({tools, authenticate, authorize} = {}) {
  if (!Array.isArray(tools)) throw new TypeError("Invalid tool registry");
  const registry = new Map();
  for (const t of tools) {
    if (!t || typeof t.name !== "string" || !NAME.test(t.name) || registry.has(t.name) ||
      !["public","protected"].includes(t.access) ||
      typeof t.description !== "string" || !t.description.trim() ||
      typeof t.input?.parse !== "function" || typeof t.output?.parse !== "function" ||
      typeof t.run !== "function" || typeof t.readOnly !== "boolean" ||
      (t.access === "public" && !t.readOnly)) throw new TypeError("Invalid tool registration");
    registry.set(t.name,Object.freeze({...t}));
  }
  const listPublic = () => [...registry.values()].filter(t=>t.access==="public");
  async function invoke(name, raw, request) {
    const t = registry.get(name);
    if (!t) return failure("UNKNOWN_TOOL");
    let principal;
    if (t.access==="protected") {
      if (typeof authenticate !== "function" || typeof authorize !== "function") return failure("UNAUTHENTICATED");
      try {
        principal = await authenticate(request);
        if (!principal || typeof principal.subject !== "string" || !principal.subject ||
          typeof principal.tenant !== "string" || !principal.tenant) return failure("UNAUTHENTICATED");
      } catch { return failure("UNAUTHENTICATED"); }
    }
    let input;
    try { input = t.input.parse(raw); } catch { return failure("INVALID_INPUT"); }
    if (t.access==="protected") {
      try { if (await authorize(principal,t.name,input)!==true) return failure("FORBIDDEN"); }
      catch { return failure("FORBIDDEN"); }
    }
    try {
      const output = await t.run(input,principal);
      let checked;
      try { checked = t.output.parse(output); } catch { return failure("INVALID_OUTPUT"); }
      const text = JSON.stringify(checked);
      if (typeof text!=="string" || text.length>65536) return failure("INVALID_OUTPUT");
      return {content:[{type:"text",text}]};
    } catch (e) { return failure(e instanceof GatewayError ? e.code : "UNAVAILABLE"); }
  }
  return Object.freeze({listPublic,invoke});
}
