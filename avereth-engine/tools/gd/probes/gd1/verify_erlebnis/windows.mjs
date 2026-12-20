import fs from 'fs';
const src = fs.readFileSync('/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/habitats.js','utf8');
const spans=[[1,1],[1,3],[4,7],[8,11],[12,14],[15,15],[15,17],[18,21],[22,25],[26,29]];
const re=/'([^'|]+)\|([a-z_]+)\|(\d+)\|(\d+)\|/g; let m; const cnt={};
while((m=re.exec(src))){const w=spans[+m[3]].join('-'); cnt[w]=(cnt[w]||0)+1;}
console.log(cnt);
