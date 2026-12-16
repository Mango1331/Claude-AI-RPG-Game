import {read} from './rec.mjs'; import fs from 'node:fs';
const R='/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const [name,stepIdx,role]=process.argv.slice(2);
const {steps}=read(R+name+'.gz');
const s=steps[+stepIdx]; const c=s.calls.find(c=>c.role===role);
fs.writeFileSync(`${name}_${stepIdx}_${role}.json`, JSON.stringify(c,null,1));
c.request.messages.forEach((m,i)=>console.log(`--- [${i}] ${m.role} ${m.content.length}\n`+m.content.slice(0,+process.argv[5]||400)));
console.log('RESPONSE', c.response.text.slice(0,1500));
