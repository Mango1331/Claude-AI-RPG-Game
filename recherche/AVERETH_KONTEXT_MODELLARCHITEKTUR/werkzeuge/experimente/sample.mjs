import {read} from '../ana/rec.mjs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const {steps}=read(R+'ivo.gz');
const roles={}; for (const s of steps) for (const c of s.calls||[]) roles[c.role]=(roles[c.role]||0)+1; console.log(roles);
const ex=steps.flatMap((s,i)=>(s.calls||[]).filter(c=>/extract/.test(c.role)).map(c=>[i,c]));
for (const [i,c] of ex.slice(40,43)) { console.log('STEP',i,c.role,Object.keys(c.response)); console.log(c.response.text.slice(0,1000)); }
const p=steps.flatMap((s,i)=>(s.calls||[]).filter(c=>c.role==='plan').map(c=>[i,c]));
for (const [i,c] of p.slice(3,8)) console.log('PLAN',i, c.response.text.slice(0,300));
