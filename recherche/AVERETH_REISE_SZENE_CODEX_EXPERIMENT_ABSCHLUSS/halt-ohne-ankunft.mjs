// Run on an engine checkout with the unchanged C2-285 source. No provider.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const [engine, archive]=process.argv.slice(2);
const mod=p=>import(pathToFileURL(path.resolve(engine,p)));
const {playTurn,archivedReport,EXTRACT}=await mod('tests/helpers/movement_chain.js');
const {foldChat}=await mod('src/host.js');
const {findQuote}=await mod('src/v4/finance_evidence.js');
const chat=execFileSync('xz',['-dc',archive],{maxBuffer:64*1024*1024}).toString().trim().split('\n').map(s=>JSON.parse(s)).filter(m=>'mes' in m);
const u=41,x=42, raw=archivedReport(chat[x]), town='loc.alderwatch', goal='loc.alderwatch.market_square.temple_of_aldaneth';
const proposed=name=>({new:{name,kind:'site',parent:town}});
const variants=[['original',raw.scene],['unreached_goal',goal],['known_interior','loc.alderwatch.green_kettle_inn'],['new_interior_same_kind_parent',proposed('locked cellar beneath the cooper’s house')],['remote_known','loc.glassmere.guild_hall'],['other_town',{new:{...raw.scene.new,parent:'loc.glassmere'}}],['canonical_halt',town],['no_scene',null]];
const reports=[];
for(const [variant,scene] of variants){
 const r=structuredClone(raw);r.scene=scene;
 const t=await playTurn(chat.slice(0,u),chat[u],chat[x],{extract:[EXTRACT(r),{...EXTRACT(r),purpose:'extract_repair'}]});
 const s=foldChat(t.chat).state,b=foldChat(t.chat,t.u).state,record=t.chat[t.x].extra.avereth;
 const pulse=t.chat[t.u].extra.avereth.events.find(e=>e.t==='outcome.recorded').d.outcome.auth.pulse;
 assert.equal(pulse.halt,true);assert.ok(!s.encounter);
 const originalBandits=Object.values(s.entities).filter(e=>e.created?.turn===s.turn && e.kind==='npc' && s.scene.present.includes(e.id)).map(e=>({id:e.id,band:s.scene.positions[e.id]?.band||s.scene.positions[e.id],aware:s.scene.awareness[e.id]}));

 if(['original','unreached_goal','new_interior_same_kind_parent','known_interior','remote_known','other_town'].includes(variant)){assert.equal(originalBandits.length,0);}
 if(['canonical_halt','no_scene'].includes(variant)){assert.equal(originalBandits.length,3);assert.equal(s.scene.at,town);}
 const actions=await playTurn(t.chat,chat[43],chat[44]);const after=foldChat(actions.chat).state;
 reports.push({variant,scene,at:s.scene.at,bandits:originalBandits,places_added:Object.keys(s.places).filter(k=>!(k in b.places)),rejected:record.rejected?.map(({seq,type,rule})=>[seq,type,rule]),next:{at:after.scene.at,present:after.scene.present,x:actions.asked.extract},status:record.extraction.status,x:t.asked.extract});
}
console.log(JSON.stringify({source:'C2-seed285-abbruch / T21, T22 on reprocessed prefix',goal,quoteChecks:raw.deltas.filter(d=>d.evidence).map(d=>({seq:d.seq,type:d.type,quote:findQuote(chat[x].mes,d.evidence).state})),reports},null,2));
