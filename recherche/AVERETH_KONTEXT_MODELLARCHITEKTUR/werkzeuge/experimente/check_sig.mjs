import zlib from 'node:zlib'; import fs from 'node:fs';
import { extractLines, extractSig, knownIds, planCommands, planSig } from './sig.mjs';
const turns=JSON.parse(zlib.gunzipSync(fs.readFileSync('exp/turns.json.gz')));
let bad=0, newc=0, tot=0;
for (const t of turns) { const K=knownIds(t.extract.request.messages); const {lines,bad:b}=extractLines(t.extract.response.text); bad+=b; for (const j of lines) { const s=extractSig(j,K); tot++; if (s.includes('NEW')) newc++; } }
console.log('extract lines',tot,'bad',bad,'with NEW',newc);
let p=0, pn=0; for (const t of turns.filter(t=>t.plan)) { const K=knownIds(t.plan.request.messages); const {commands}=planCommands(t.plan.response.text); if(!commands) pn++; else p+=commands.length; }
console.log('plan cmds',p,'unparsed',pn);
