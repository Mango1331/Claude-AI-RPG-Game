const E='/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E+'tests/helpers.js');
const P = await import(E+'src/v4/planner.js');
const X = await import(E+'src/v4/extract.js');
const content = await loadProductContent();
const plan = P.plannerSystem(content.commandVocab, { fight: false, privateQuests: false, ruleset: 2 });
const ext = X.extractorRequest(X.worldVocab(content.deltaVocab, { meta: {} }), { catalog: '', actions: '', player: '', expectedKeys: {}, reply: '' }).messages[0].content;
const classify = (line) => /\b(price|offer|buy|sell|bid|pay|coin|gold|trade|money|purchase|cost)\w*/i.test(line) ? 'trade/money'
  : /\b(go|travel|journey|arriv|route|destination|exit|enter|relation|guide)\w*/i.test(line) ? 'movement'
  : /\b(quest|contract|guild|board|register|rank)\w*/i.test(line) ? 'guild/quest'
  : /\b(learn|skill|train|study|passive|development|class)\w*/i.test(line) ? 'learning'
  : /\b(fight|attack|combat|flee|opponent|stealth|sneak)\w*/i.test(line) ? 'combat'
  : /\b(party|invite|follow|companion)\w*/i.test(line) ? 'party' : 'other';
for (const [name, text] of [['planner', plan], ['extractor', ext]]) {
  const by = {};
  for (const l of text.split('\n')) { const k = classify(l); by[k] = (by[k]||0) + l.length; }
  const tot = text.length;
  console.log(name, Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${Math.round(100*v/tot)}%`).join(', '));
}
