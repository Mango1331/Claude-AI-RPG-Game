const { loadProductContent } = await import('/home/user/a0/avereth-engine/tests/helpers.js');
const X = await import('/home/user/a0/avereth-engine/src/v4/extract.js');
const content = await loadProductContent();
const vocab = content.deltaVocab;
const sys = X.extractorSystem(vocab);
const total = sys.length;
// split vocabulary text per delta type
const vt = X.deltaVocabularyText(vocab);
const blocks = vt.split(/\n(?=[a-z][a-z._]+[ :(])/);
const tradeRe = /^(offer|bid|sale|coin|payment|gift|purchase|transaction|price|trade|item|object)/;
let tradeChars = 0; const shown = [];
for (const b of blocks) { const k = b.split(/[ :(\n]/)[0]; if (tradeRe.test(k)) { tradeChars += b.length; shown.push(k + ':' + b.length); } }
const rules = X.formatRules ? X.formatRules(vocab) : '';
const tradeRuleLines = sys.split('\n').filter(l => /\b(offer|bid|price|gold|coin|sell|buy|pay|trade|seller|buyer|goods|wares)\b/i.test(l));
console.log('Extraktor-Systemprompt Zeichen', total, '≈', Math.round(total / 4), 'Tokens (4 Zeichen/Token)');
console.log('Vokabular-Text Zeichen', vt.length, '| Blöcke', blocks.length);
console.log('Handels-/Objektblöcke', shown.join(', '), '| Summe', tradeChars);
console.log('Zeilen des Systemprompts mit Handelswörtern:', tradeRuleLines.length, 'von', sys.split('\n').length, '| Zeichen', tradeRuleLines.reduce((n, l) => n + l.length, 0));
console.log(Object.keys(vocab.deltas));
