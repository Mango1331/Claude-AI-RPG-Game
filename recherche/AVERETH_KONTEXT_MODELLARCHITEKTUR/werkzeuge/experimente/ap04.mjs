import {read} from '../ana/rec.mjs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const out={};
for (const k of ['ivo','linn','mara','pilot']) {
  const {steps}=read(R+k+'.gz');
  let since=[], turns=0, withSys=0, kinds={};
  let prevState=null;
  for (const s of steps) {
    const narr=(s.calls||[]).some(c=>c.role==='narrator');
    const st=JSON.stringify(s.state??null);
    if (narr) { turns++; if (since.length) { withSys++; } since=[]; }
    else if (prevState!==null && st!==prevState) { since.push(s.action?.label||s.action?.kind||'?'); const lab=String(s.action?.label||s.action?.kind||'?').slice(0,40); kinds[lab]=(kinds[lab]||0)+1; }
    prevState=st;
  }
  out[k]={steps:steps.length, narratedTurns:turns, narratedAfterSystemChange:withSys, topActions:Object.entries(kinds).sort((a,b)=>b[1]-a[1]).slice(0,8)};
}
console.log(JSON.stringify(out,null,1));
const {steps}=read(R+'linn.gz'); console.log(Object.keys(steps[10]), JSON.stringify(steps[10].state).slice(0,200), JSON.stringify(steps[10].patch).slice(0,300));
