const { loadProductContent } = await import('/home/user/a0/avereth-engine/tests/helpers.js');
const X = await import('/home/user/a0/avereth-engine/src/v4/extract.js');
const content = await loadProductContent();
const vocab = content.deltaVocab;
const sys = X.extractorSystem(vocab);
const types = vocab.deltas.map(d => d.type);
console.log(types.join(', '));
// measure per type: length of the text line(s) in the system prompt starting with type name
const lines = sys.split('\n');
const perType = {};
for (const l of lines) { const m = /^\s*[-*]?\s*([a-z_.]+)\b/.exec(l); if (m && types.includes(m[1])) perType[m[1]] = (perType[m[1]] || 0) + l.length; }
const trade = ['offer', 'bid', 'sale', 'coin', 'payment', 'gift', 'object.new', 'object.move', 'object.mark'];
let sum = 0; for (const t of Object.keys(perType)) if (trade.some(x => t.startsWith(x))) sum += perType[t];
console.log(perType);
console.log('Summe Handels-/Münz-/Objekttypen', sum, 'Zeichen von', sys.length);
