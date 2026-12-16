import fs from 'node:fs';
const E='/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E+'tests/helpers.js');
const H = await import(E+'src/host.js');
const { estimateTokens } = await import(E+'src/util.js');
const content = await loadProductContent();
const chat = fs.readFileSync(process.argv[2],'utf8').split('\n').slice(1).filter(Boolean).map(l=>JSON.parse(l));
const toks = [];
for (let u = 0; u < chat.length; u++) {
  const m = chat[u]; const r = H.rec(m);
  if (!m.is_user || !r?.events?.length || r.command) continue;
  try { const b = H.turnBlock(chat, u, content, {}); toks.push(b.context.tokens ?? estimateTokens(b.context.text)); } catch (e) { }
}
toks.sort((a,b)=>a-b);
console.log('engine block turns', toks.length, 'median tok', toks[Math.floor(toks.length/2)], 'max', toks.at(-1));
const card = fs.readFileSync(E+'content/narrator/Avereth_Narrator_Contract_v4.txt','utf8');
console.log('narrator contract v4 card tok~', estimateTokens(card), 'chars', card.length);
