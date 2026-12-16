import {createGateway,GatewayError} from "../../../shared/mcp-gateway/src/index.mjs";
import {planRoute} from "../../../plugins/orax/core/router.mjs";
import {moduleCatalog} from "../../../plugins/orax/core/registry.mjs";
export const UPDATE_ENDPOINT = "https://plugin-services.zhivixa.workers.dev/mcp";
const scopes=["conversation","standalone-project","registered-workspace"];
const states=["unconfigured","disabled","enabled","manual"];
export function makeTools(z,callUpdate) {
  const empty=z.object({}).strict();
  const version=z.string().regex(/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/);
  // Only public release fields; never forward context or authorization headers.
  const releaseResult=z.object({plugin_id:z.literal("orax"),installed_version:version,latest_version:version,update_available:z.boolean(),catalog_commit:z.string().regex(/^[a-f0-9]{40}$/),source_commit:z.string().regex(/^[a-f0-9]{40}$/),release_notes:z.array(z.string().max(4000)).max(40)}).strip();
  return [
    {name:"get_orax_capabilities",description:"Read public ORAX module inventory and limitations. No user data.",input:empty,output:z.object({modules:z.array(z.string()),privateOperations:z.literal(false),executionAuthorized:z.literal(false)}).strict(),run:async()=>({modules:[...moduleCatalog],privateOperations:false,executionAuthorized:false})},
    {name:"plan_orax_route",description:"Plan a route using public categorical choices only. Do not submit project names, context, identifiers, credentials or personal data. Not authorization.",input:z.object({scope:z.enum(scopes),modules:z.array(z.enum(moduleCatalog)).max(6).optional(),persistence:z.enum(states).optional()}).strict(),output:z.object({core:z.literal("unified-continuity"),scope:z.enum(scopes),modules:z.array(z.enum(moduleCatalog)),entrySkills:z.array(z.string()),guidanceAuthority:z.string(),authority:z.string(),persistence:z.object({state:z.enum(states),personalReadEligible:z.boolean(),personalWriteEligible:z.boolean(),personalFallbackEligible:z.boolean(),manualExportEligible:z.boolean(),requiresVerifiedPrivateRoot:z.boolean(),requiresExplicitSaveAuthorization:z.literal(true),executionAuthorized:z.literal(false)}).strict(),projectNativeEligible:z.boolean(),requiresWorkspacePolicy:z.boolean(),requiresIdentityAndAccessVerification:z.literal(true),requiresExplicitCheckpointAuthorization:z.literal(true),executionAuthorized:z.literal(false)}).strict(),run:async input=>{try{return planRoute(input)}catch{throw new GatewayError("INVALID_INPUT")}}},
    {name:"check_orax_updates",description:"Check only ORAX's supplied installed version against the existing shared public release service. Unavailable or unreleased is unknown, not up to date. Never installs updates.",input:z.object({installed_version:version}).strict(),output:releaseResult,run:async input=>{if(typeof callUpdate!=="function")throw new GatewayError("UNAVAILABLE");return callUpdate({plugin_id:"orax",installed_version:input.installed_version})}}
  ].map(t=>({...t,access:"public",readOnly:true}));
}
export const makeGateway=(z,callUpdate)=>createGateway({tools:makeTools(z,callUpdate)});
