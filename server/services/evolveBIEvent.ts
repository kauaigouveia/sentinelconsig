import { createHmac, randomUUID } from 'node:crypto';
import { waitUntil } from '@vercel/functions';
import { logger } from '../logger.js';

const EVOLVE_TENANT = 'cmwwf76ef0000jm074ydgay0f';
const ENDPOINT = 'https://www.evolvepromotora.com.br/api/sentinel-event';
export function isEvolveProposalEvent(tenantId:string, entity:string, type:string) {
  return tenantId === EVOLVE_TENANT && entity.toLowerCase() === 'proposal' && /^PROPOSAL_(CREATED|UPDATED|DELETED|STATUS_CHANGED|RESTORED)$/.test(type);
}
export function eventHeaders(token:string, timestamp=Date.now(), eventId=randomUUID()) {
  const ts=String(timestamp);
  return {
    'x-sentinel-timestamp':ts,
    'x-sentinel-event-id':eventId,
    'x-sentinel-signature':'v1='+createHmac('sha256',token).update('evolve-bi:proposals.changed:v1\n'+ts+'\n'+eventId).digest('hex'),
  };
}
export async function deliverEvolveEvent(token:string, transport:typeof fetch=fetch):Promise<boolean> {
  const headers=eventHeaders(token);
  for(let attempt=0;attempt<3;attempt++){
    try{
      const response=await transport(ENDPOINT,{method:'POST',headers,redirect:'error',signal:AbortSignal.timeout(4000),cache:'no-store'});
      if(response.ok)return true;
      if(response.status<500 && response.status!==429)return false;
    }catch{/* Retry temporary delivery errors. */}
    if(attempt<2)await new Promise(resolve=>setTimeout(resolve,250*(attempt+1)));
  }
  return false;
}
export function notifyEvolveProposalEvent(tenantId:string, entity:string, type:string):void {
  const token=process.env.SENTINEL_BI_READ_TOKEN;
  // Never send events from preview deployments or other tenants.
  if(process.env.VERCEL_ENV!=='production'||!token||token.length<48||!isEvolveProposalEvent(tenantId,entity,type))return;
  const task=deliverEvolveEvent(token).then(ok=>{if(!ok)logger.warn('EVOLVE BI event delivery failed; periodic read remains active.');}).catch(()=>{logger.warn('EVOLVE BI event delivery failed; periodic read remains active.');});
  try{waitUntil(task);}catch{/* Existing request and periodic BI reads remain unaffected. */}
}
