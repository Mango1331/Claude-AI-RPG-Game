import { turns, sections } from './sections.mjs';
const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9'’ ]+/g, ' ').split(/\s+/).filter(Boolean);
const grams = (w, n) => { const g = new Set(); for (let i = 0; i + n <= w.length; i++) g.add(w.slice(i, i + n).join(' ')); return g; };
const N = 6;
const cats = { headFor: 0, otherQuote: 0 }; const ex = [];
let memLines = 0, headForAll = 0;
for (const t of turns()) {
  const rel = sections(t.next).find((s) => s.head === 'RELEVANT');
  if (!rel) continue;
  const hist = t.narrator.messages.filter((m) => m.role !== 'system');
  const hg = grams(words(hist.map((m) => m.content).join(' \n ')), N);
  for (const line of rel.text.split('\n').slice(1)) {
    if (/^- \[Day/.test(line)) memLines++;
    const generic = /Alaric: "I (?:head for|go to|travel to|return to)[^"]{0,80}\."$/.test(line);
    if (generic) headForAll++;
    const hit = [...grams(words(line), N)].filter((x) => hg.has(x)).length;
    if (hit < 2) continue;
    if (generic) cats.headFor++; else { cats.otherQuote++; ex.push(`${t.k}/${t.step.split('/')[1]} [${hit}]: ${line.slice(0, 260)}`); }
  }
}
console.log({ memLines, headForAll, ...cats });
console.log(ex.slice(0, 30).join('\n'));
