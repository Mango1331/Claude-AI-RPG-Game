import {read} from '../ana/rec.mjs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
for (const k of ['ivo','linn','mara','pilot']) {
  const {steps}=read(R+k+'.gz');
  const pat={}; for (const s of steps) { const sig=(s.calls||[]).map(c=>c.role).join('+'); pat[sig]=(pat[sig]||0)+1; }
  console.log(k, steps.length, JSON.stringify(pat));
}
const {steps}=read(R+'ivo.gz'); const s=steps.find(s=>(s.calls||[]).some(c=>c.role==='narrator')); console.log(Object.keys(s), s.type, JSON.stringify(s).slice(0,300));
