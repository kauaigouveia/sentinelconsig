import historicalReplacement from '../data/portabilityRulesReplacement20261030.json';
import latest from '../data/portabilityRulesReplacement20261103.json';

export const daycovalAmendment={
 id:'DAYCOVAL_PORTABILITY_AMENDMENT_20261030',
 source:'Esclarecimento substitutivo do responsável · Daycoval',
 sourceFile:'docs/sources/daycoval-portability-amendment-20261030.md',
 receivedAt:'2026-10-30',effectiveAt:null,
 ageReference:'START' as 'START'|'END'|null,
 bands:[
  {minAge:21,maxMonths:62*12+11,maxDays:29,maxTerm:108,maxContract:400000},
  {minAge:63,maxMonths:65*12+11,maxDays:29,maxTerm:96,maxContract:350000},
  {minAge:66,maxMonths:72*12+11,maxDays:29,maxTerm:84,maxContract:300000},
 ],
};
/** One active projection for policy, guides and simulation. Original source stays archived intact. */
export const archivedPortabilityReplacement={...historicalReplacement,banks:historicalReplacement.banks.map((bank:any)=>{
 if(bank.id!=='daycoval')return bank;
 const {maxEndMonths:_oldMonths,maxEndDays:_oldDays,...criteria}=bank.criteria;
 const fields=bank.fields.map(([label,value]:string[])=>[label,label==='Limite de idade'?'21–62a11m29d: 108x / R$ 400.000; 63–65a11m29d: 96x / R$ 350.000; 66–72a11m29d: 84x / R$ 300.000. Idade na contratação.':label==='Portabilidade pura'?'Permitida pela atualização substitutiva':value]);
 return {...bank,criteria:{...criteria,pure:true,portabilityAgeBands:daycovalAmendment.bands,ageReference:daycovalAmendment.ageReference},fields,
  text:fields.map(([label,value]:string[])=>`${label}: ${value}`).join('\n'),amendment:daycovalAmendment};
})};
const latestIds=new Set(latest.banks.map(bank=>bank.id));
const sourceMetadata=(doc:typeof latest|typeof historicalReplacement)=>({id:doc.id,source:doc.source,sourceFile:doc.sourceFile,sourceSha256:doc.sourceSha256,receivedAt:doc.receivedAt,effectiveAt:doc.effectiveAt,precedence:doc.precedence});
/** Latest supplied banks replace their predecessors. Unlisted banks keep their own provenance. */
export const activePortabilityReplacement={...latest,currentBankCount:latest.banks.length,banks:[
 ...latest.banks.map(bank=>{
  const entry={...bank,policySource:sourceMetadata(latest)};
  if(bank.id!=='daycoval')return entry;
  const fields=bank.fields.map(([label,value])=>[label,label==='Unificar parcelas'?'Até 13 contratos':value]);
  return {...entry,criteria:{...bank.criteria,unify:13},fields,text:bank.text.replace('Até 3 parcelas','Até 13 contratos')};
 }),
 ...archivedPortabilityReplacement.banks.filter(bank=>!latestIds.has(bank.id)).map(bank=>({...bank,policySource:sourceMetadata(historicalReplacement)})),
] as any[]};
export function replacementSources(bank:any){
 const source=bank.policySource||sourceMetadata(historicalReplacement);
 return [...(bank.id==='daycoval'&&bank.policySource?[{file:'docs/sources/daycoval-unification-20261203.md',receivedAt:'2026-12-03',effectiveAt:null,page:null,precedence:'Atualização operacional do responsável: limite de unificação'}]:[]),{file:source.sourceFile,receivedAt:source.receivedAt,effectiveAt:source.effectiveAt,page:bank.page,sha256:source.sourceSha256,precedence:source.precedence},
  ...(!bank.policySource&&bank.amendment?[{file:bank.amendment.sourceFile,receivedAt:bank.amendment.receivedAt,effectiveAt:bank.amendment.effectiveAt,page:null,precedence:'Esclarecimento anterior arquivado'}]:[])];
}
