import { describe, it, expect, vi } from 'vitest';
import { createHmac } from 'node:crypto';
import { isEvolveProposalEvent,eventHeaders,deliverEvolveEvent } from '../server/services/evolveBIEvent';
const tenant='cmwwf76ef0000jm074ydgay0f', token='x'.repeat(64);
describe('EVOLVE BI event sender',()=>{
 it('only permits proposal events for Evolve',()=>{
   expect(isEvolveProposalEvent(tenant,'Proposal','PROPOSAL_UPDATED')).toBe(true);
   expect(isEvolveProposalEvent('other','Proposal','PROPOSAL_UPDATED')).toBe(false);
   expect(isEvolveProposalEvent(tenant,'Notification','PROPOSAL_UPDATED')).toBe(false);
 });
 it('signs the versioned event without proposal or customer data',()=>{
   const h=eventHeaders(token,1796050000000);
   expect(Object.keys(h)).toHaveLength(3);
   expect(h['x-sentinel-signature']).toBe('v1='+createHmac('sha256',token).update('evolve-bi:proposals.changed:v1\n'+h['x-sentinel-timestamp']+'\n'+h['x-sentinel-event-id']).digest('hex'));
 });
 it('retries temporary errors with the same signed event',async()=>{
   const send=vi.fn<typeof fetch>().mockResolvedValueOnce(new Response(null,{status:503})).mockResolvedValueOnce(new Response(null,{status:200}));
   expect(await deliverEvolveEvent(token,send)).toBe(true);
   expect(send.mock.calls[0][1]?.headers).toEqual(send.mock.calls[1][1]?.headers);
   expect(send.mock.calls[0][1]?.redirect).toBe('error');
 });
});
