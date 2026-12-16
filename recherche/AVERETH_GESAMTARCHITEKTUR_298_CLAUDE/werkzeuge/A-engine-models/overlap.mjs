import fs from 'node:fs';
const E='/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E+'tests/helpers.js');
const P = await import(E+'src/v4/planner.js');
const X = await import(E+'src/v4/extract.js');
const content = await loadProductContent();
const plan = P.plannerSystem(content.commandVocab, { fight: false, privateQuests: false, ruleset: 2 });
const ext = X.extractorRequest(X.worldVocab(content.deltaVocab, { meta: {} }), { catalog: '', actions: '', player: '', expectedKeys: {}, reply: '' }).messages[0].content;
const narr = fs.readFileSync(E+'content/narrator/Avereth_Narrator_Contract_v4.txt','utf8');
const words = (t) => t.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(Boolean);
const sh = (t, n=6) => { const w = words(t); const s = new Set(); for (let i=0;i+n<=w.length;i++) s.add(w.slice(i,i+n).join(' ')); return s; };
const A=sh(plan), B=sh(ext), N=sh(narr);
const inter=(x,y)=>[...x].filter(v=>y.has(v)).length;
console.log('6-gram shingles: planner',A.size,'extractor',B.size,'narrator',N.size);
console.log('planner∩extractor',inter(A,B),'planner∩narrator',inter(A,N),'extractor∩narrator',inter(B,N));
// topic mentions
const topics = {trade:/\b(offer|price|bid|sell|buy|coin|gold)\b/g, travel:/\b(go|arriv\w*|halt|journey|travel\w*)\b/g, quest:/\b(quest|contract|guild|board)\b/g, party:/\b(party|invite|member)\b/g};
for (const [k,re] of Object.entries(topics)) console.log(k, 'planner', (plan.match(re)||[]).length, 'extractor', (ext.match(re)||[]).length, 'narrator', (narr.match(re)||[]).length);
