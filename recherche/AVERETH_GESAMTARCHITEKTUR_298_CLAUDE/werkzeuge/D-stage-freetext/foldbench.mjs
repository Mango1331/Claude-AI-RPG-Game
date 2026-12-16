import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { foldChat } = await import(E+'/src/host.js');
const { createProjection, stampOf } = await import(E+'/src/ui/projection.js');
const { hash32 } = await import(E+'/src/util.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const t=b.toString();
  if(f.includes('.jsonl'))return t.trim().split('\n').map(l=>JSON.parse(l)).filter(x=>x.mes!==undefined);
  const j=JSON.parse(t);return Array.isArray(j)?j:j.chat;};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
const SC = JSON.parse(gunzipSync(fs.readFileSync(E+'/tests/ui/fixtures/scenarios.json.gz'))).scenarios;
function longChat(n){
  const chat = structuredClone(SC.s01_stadt.chat.slice(0, 111));
  const s = foldChat(chat).state; let serial=0;
  const stops = ['loc.ashbridge.the_copper_kettle', 'loc.ashbridge.guild_hall', 'loc.the_east_road_by_the_fish_cart', 'loc.ashbridge.verge', 'realm.duskreach'];
  for (let i = 0; chat.length < n; i++) { const at = stops[i % stops.length];
    const ut=`go ${++serial}`, rt=`scene ${++serial}`;
    chat.push({name:'Alaric',is_user:true,mes:ut,extra:{avereth:{v:3,events:[],input_hash:hash32(ut)}}},
      {name:'N',is_user:false,mes:rt,extra:{avereth:{v:3,events:[{ t: 'scene.moved', d: { at, location: s.places[at].parent || at, place: s.places[at].name, reset_present: true } }, { t: 'time.advanced', d: { minutes: 20, why: 'travel' } }],text_hash:hash32(rt),extraction:{status:'applied'}}}}); }
  return chat;
}
const cases=[['user30_288',read(E+'/tests/v4/fixtures/user30_288.json.gz')],['user29_287',read(E+'/tests/v4/fixtures/user29_287.json.gz')],['synthetic1000',longChat(1000)],['synthetic5000',longChat(5000)]];
for(const [name,chat] of cases){
  const fold=[];for(let i=0;i<9;i++){const t=performance.now();foldChat(chat);fold.push(performance.now()-t);}
  const p=createProjection(); p.current(chat);
  const reads=[];for(let i=0;i<200;i++){const t=performance.now();p.current(chat);reads.push(performance.now()-t);}
  const clone=[];const st=p.current(chat).state;for(let i=0;i<20;i++){const t=performance.now();structuredClone(st);clone.push(performance.now()-t);}
  console.log(JSON.stringify({name,msgs:chat.length,fold_full_ms_median:+med(fold).toFixed(2),projection_cached_read_ms_median:+med(reads).toFixed(3),state_clone_ms_median:+med(clone).toFixed(2),state_json_kb:Math.round(JSON.stringify(st).length/1024)}));
}
