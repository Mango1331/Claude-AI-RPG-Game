// World-memory and travel statistics across recordings (offline).
import {read} from '/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs';
const c={}, rej={}, pulse={}, inc=(o,k,n=1)=>o[k]=(o[k]||0)+n;
let travelHud=0, travelText=0;
for (const f of process.argv.slice(2)) { const r=read(f);
 for (const s of r.steps) { const ev=s.patch.tail.flatMap(m=>m.extra?.avereth?.events||[]);
  for (const e of ev) { inc(c,e.t);
   if (e.t==='delta.rejected') inc(rej,e.d.rule+(e.d.reason?': '+e.d.reason.replace(/line \d+|seq \d+|\d+/g,'#').slice(0,70):''));
   if (e.t==='pulse.outcome') inc(pulse,(e.d.rolled?'rolled':'not')+':'+(e.d.open?e.d.kind:'none'));
   if (e.t==='cmd.resolved' && e.d.type==='go' && e.d.status!=='refused' && s.inputs.length) { if (s.action.kind==='text') travelText++; else travelHud++; } } } }
const pick=['extract.applied','extract.failed','delta.rejected','overreach.noted','memory.recorded','fact.asserted','knowledge.gained','place.created','entity.created','thread.set','time.advanced','scene.entered','quest.status','level.up','party.member','item.sold','transaction.completed','cmd.expired'];
console.log(JSON.stringify({counts:Object.fromEntries(pick.map(k=>[k,c[k]||0])),pulse,travel:{hud:travelHud,text:travelText},rejectedTop:Object.entries(rej).sort((a,b)=>b[1]-a[1]).slice(0,12)},null,1));
