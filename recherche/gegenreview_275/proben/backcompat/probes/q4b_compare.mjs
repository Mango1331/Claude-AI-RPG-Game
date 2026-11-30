// Q4b: the planner requests of q4b_mixed.mjs on both builds, and what a typed selection adds on .275.
import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
for (const k of ['u20 free', 'hall quest.accept (old kind, hud_free)', 'hall free']) { if (!a[k]) continue; console.log(`${k}: planner request bytes equal on both builds: ${same(a[k].requests, b[k].requests)} | narrator block equal: ${a[k].context === b[k].context} | result equal: ${same([a[k].action, a[k].resolutions, a[k].commands], [b[k].action, b[k].resolutions, b[k].commands])}`); }
const go = b['u20 go (hud_free)'], free = b['u20 free'];
console.log(`travel choice vs free text (.275): system prompt equal ${go.requests[0].messages[0].content === free.requests[0].messages[0].content} | user prompt equal ${go.requests[0].messages[1].content === free.requests[0].messages[1].content} | extra messages ${go.requests[0].messages.length - free.requests[0].messages.length}`);
console.log('--- the extra message of the travel choice:\n' + go.requests[0].messages[2].content);
console.log('--- the scripted planner answered with a stealth manner; commands executed:', JSON.stringify(go.commands));
const bd = b['hall board.read (hud_free)'], f2 = b['hall free 2'];
console.log(`board.read vs free text (.275): system equal ${bd.requests[0].messages[0].content === f2.requests[0].messages[0].content} | user equal ${bd.requests[0].messages[1].content === f2.requests[0].messages[1].content} | extra messages ${bd.requests[0].messages.length - f2.requests[0].messages.length}`);
console.log('--- the extra message of board.read:\n' + bd.requests[0].messages[2].content);
const old = b['hall quest.accept (old kind, hud_free)'];
if (old) { const g = (s) => s.replace(/HOST HUD SELECTION \(typed player input, not story\): \{.*?\}\n/, 'SEL\n'); console.log("the binding text of the new kind equals the old kind's (selection JSON aside):", g(bd.requests[0].messages[2].content) === g(old.requests[0].messages[2].content)); }
