import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=process.argv[2]; const url=s=>pathToFileURL(path.resolve(root,s)); 
const {playTurn,PLAN,EXTRACT}=await import(url('tests/helpers/movement_chain.js'));
const {foldChat,rec}=await import(url('src/host.js'));
const F=JSON.parse(gunzipSync(fs.readFileSync(url('tests/v4/fixtures/user26_286_originals.json.gz'))));
for (const mode of ['original','free']) for(const [at,present,aware] of [['loc.mossback_warrens',true,true],['loc.ashbridge.guild_hall',true,true],['loc.ashbridge',true,true],['loc.ashbridge.verge',false,false],['loc.ashbridge.verge',false,true],['loc.mossback_warrens',false,true],['loc.ashbridge.verge',true,true]]) {
 const r=JSON.parse(F.answers[33].content);
 for(const d of r.deltas)if(['creature.new','aware'].includes(d.type)){d.scene=at;if(d.type==='creature.new')d.present=present;else if(!aware)d.who='nobody';}
 const text='I search the bank for drag marks';
 const t=await playTurn(F.chat.slice(0,23),mode==='original'?F.chat[23]:text,mode==='original'?F.chat[24]:F.chat[24].mes,{plan:[mode==='original'?{purpose:'plan',content:F.answers[31].content}:PLAN([{seq:1,type:'activity',kind:'search',minutes:null,until:null,what:'drag marks on the bank',quote:text}])],extract:[EXTRACT(r)]});
 const b=foldChat(t.chat,t.x).state,s=foldChat(t.chat).state;
 const fauna=s=>s.scene.present.filter(id=>/serpent/.test(s.entities[id]?.species)&&s.entities[id].status!=='dead');
 const ev=rec(t.chat[t.x]);if(!ev)throw Error(JSON.stringify([t.prep.action,t.asked])); console.log(JSON.stringify({mode,at,present,aware,before:fauna(b),after:fauna(s),rejected:ev.rejected?.map(d=>d.type+':'+d.rule),from:fauna(s).map(id=>s.entities[id].source),search:b.searches.at(-1)?.result}));
}
