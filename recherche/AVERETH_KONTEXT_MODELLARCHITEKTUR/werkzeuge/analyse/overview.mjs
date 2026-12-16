import {read} from './rec.mjs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const {head,steps}=read(R+process.argv[2]+'.gz');
console.log(Object.keys(head), head.format);
console.log('steps',steps.length, Object.keys(steps[0]));
const s=steps.find(s=>s.calls?.some(c=>c.role==='narrator'));
for(const c of s.calls){ console.log(c.role, c.model, Object.keys(c.request), c.request.messages.map(m=>m.role+':'+(typeof m.content==='string'?m.content.length:JSON.stringify(m.content).length)).join(' | '), JSON.stringify({...c.request,messages:undefined}).slice(0,600)); console.log(' resp', JSON.stringify({...c.response,text:undefined}).slice(0,300));}
