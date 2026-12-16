import fs from 'node:fs';
import {foldChat} from '/home/user/a0/avereth-engine/src/host.js';
import {clone} from '/home/user/a0/avereth-engine/src/util.js';
const chat=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>JSON.parse(l));
const f=foldChat(chat,chat.length);
const s=f.state;
const size=JSON.stringify(s).length;
const ts=[];for(let i=0;i<15;i++){const t=performance.now();clone(s);ts.push(performance.now()-t);}
ts.sort((a,b)=>a-b);
console.log('state chars',size,'clone ms median',ts[7].toFixed(2),'min',ts[0].toFixed(2));
