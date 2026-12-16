import { turns, sections } from './sections.mjs';
const words = (s) => String(s).toLowerCase().replace(/[^a-z0-9'’ ]+/g, ' ').split(/\s+/).filter(Boolean);
const grams = (w, n) => { const g = new Set(); for (let i = 0; i + n <= w.length; i++) g.add(w.slice(i, i + n).join(' ')); return g; };
const N = 6;
let lines = 0, quoting = 0, chars = 0, quotingChars = 0, turnsWith = 0;
const examples = [];
const kinds = {};
for (const t of turns()) {
  const rel = sections(t.next).find((s) => s.head === 'RELEVANT');
  if (!rel) continue;
  const hist = t.narrator.messages.filter((m) => m.role !== 'system');
  const hg = grams(words(hist.map((m) => m.content).join(' \n ')), N);
  let any = false;
  for (const line of rel.text.split('\n').slice(1)) {
    lines++; chars += line.length;
    const w = words(line), g = [...grams(w, N)];
    const hit = g.filter((x) => hg.has(x)).length;
    const kind = (line.match(/^- \[?([a-z_]+)/i) || [, '?'])[1];
    kinds[kind] = kinds[kind] || [0, 0];
    kinds[kind][0]++;
    if (hit >= 2) { quoting++; quotingChars += line.length; any = true; kinds[kind][1]++; if (examples.length < 8) examples.push(`${t.k}/${t.step.split('/')[1]}: ${line.slice(0, 220)}`); }
  }
  if (any) turnsWith++;
}
console.log({ lines, quoting, chars, quotingChars, turnsWith, share: (quotingChars / chars).toFixed(3) });
console.log(kinds);
console.log(examples.join('\n'));
