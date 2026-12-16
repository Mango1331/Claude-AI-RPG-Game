// F3 blind packets: per situation the player input, the narrator reply, a short before-state, and the engine-booked
// events of 7 variants (original reference + rep 1 of six routes) in a per-situation shuffled order. Key kept apart.
import fs from 'node:fs';
import zlib from 'node:zlib';
const D = new URL('.', import.meta.url).pathname;
const rows = fs.readFileSync(`${D}results.jsonl`, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const ref = JSON.parse(fs.readFileSync(`${D}reference.json`));
const situations = JSON.parse(fs.readFileSync(`${D}situations.json`));
const ROUTES = ['glm53', 'glm47off', 'oss20low', 'oss20med', 'qwen3a3b', 'mistral24'];
const NOISE = new Set(['pulse.outcome', 'memory.recorded', 'extract.applied', 'extract.failed']);
const DROP = new Set(['seq', 'turn', 'by', 'v', 'minute', 'msg', 'source', 'since', 'created']);
let seed = 20261216; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clean = (v) => Array.isArray(v) ? v.map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => !DROP.has(k)).map(([k, x]) => [k, clean(x)])) : v;
const render = (e) => { let d; try { d = clean(JSON.parse(e[1])); } catch { d = e[1].replace(/"id":"[fT]\.t\d+\.[^"]*",/g, '') + ' …(gekürzt)'; } if (d?.fact) delete d.fact.id; if (d?.thread) delete d.thread.id; return `- ${e[0]} ${typeof d === 'string' ? d : JSON.stringify(d)}`; };
const name = (w, id) => { const e = w.entities?.[id]; return e ? `${e.name || e.traits || id} (${id})` : id; };
function before(w) {
  const pc = w.entities.pc, s = w.scene || {};
  const lines = [`Ort: ${s.place || s.location} (${s.at || s.location}), Uhr: Tag ${Math.floor(w.clock.minute / 1440) + 1} ${String(Math.floor(w.clock.minute % 1440 / 60)).padStart(2, '0')}:${String(w.clock.minute % 60).padStart(2, '0')}`,
    `Anwesend: ${(s.present || []).map((id) => name(w, id)).join('; ') || '–'}`,
    `Spielfigur: ${pc.name}, Stufe ${pc.sheet.level} ${pc.sheet.class}, HP ${pc.sheet.hp} MP ${pc.sheet.mp} STA ${pc.sheet.sta}, Gold ${pc.sheet.gold}`,
    `Inventar: ${Object.entries(pc.sheet.inventory || {}).map(([k, n]) => `${k}×${n}`).join(', ')}`,
    `Ausrüstung: ${Object.entries(pc.sheet.equipment || {}).map(([k, v]) => `${k}=${v}`).join(', ')}`];
  if (w.encounter) lines.push(`Begegnung: ${JSON.stringify(clean(w.encounter)).slice(0, 700)}`);
  const quests = Object.values(w.quests || {}).filter((q) => !['completed', 'failed', 'abandoned'].includes(q.status));
  if (quests.length) lines.push(`Offene Aufträge: ${quests.map((q) => `${q.title || q.id} [${q.status}]`).join('; ')}`);
  if ((s.threats || []).length) lines.push(`Bedrohungen: ${JSON.stringify(s.threats).slice(0, 300)}`);
  return lines.join('\n');
}
const variant = (r) => {
  if (!r) return null;
  const ev = r.events.filter((e) => !NOISE.has(e[0]) && e[0] !== 'delta.rejected');
  const status = r.status === 'applied' ? (r.emergency ? 'übernommen (nach Notfall-Wiederholung)' : 'übernommen') : 'Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert';
  return { status, rejected: r.rejectedDeltas ?? 0, lines: ev.map(render) };
};
const packets = [], key = {};
for (const sk of situations) {
  const [camp, n] = sk.split(':');
  const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(`${D}../x3/chats/${camp}_${n}.json.gz`)));
  const input = chat.chat[chat.i - 1]?.is_user ? chat.chat[chat.i - 1].mes : '(kein Spielerzug davor – Systemzug)';
  const R = ref[sk];
  const vs = [{ src: 'reference', v: { status: R.valid ? 'übernommen' : 'FEHLGESCHLAGEN', rejected: (R.events.filter((e) => e[0] === 'delta.rejected')).length, lines: R.events.filter((e) => !NOISE.has(e[0]) && e[0] !== 'delta.rejected').map(render) } }];
  for (const route of ROUTES) { const r = rows.find((x) => x.route === route && x.key === sk && x.rep === 1 && !x.providerFailure); vs.push({ src: route, v: variant(r) }); }
  if (vs.some((x) => !x.v)) { console.error('incomplete', sk, vs.filter((x) => !x.v).map((x) => x.src)); continue; }
  const distinct = new Set(vs.map((x) => x.v.status + x.v.lines.join('\n')));
  // multiset intersection: what every variant booked (mostly the engine's own deterministic part) is shown once
  const count = (ls) => ls.reduce((m, l) => m.set(l, (m.get(l) || 0) + 1), new Map());
  let common = count(vs[0].v.lines);
  for (const x of vs.slice(1)) { const c = count(x.v.lines); common = new Map([...common].map(([l, n]) => [l, Math.min(n, c.get(l) || 0)]).filter(([, n]) => n > 0)); }
  const commonLines = [];
  for (const [l, n] of common) for (let i = 0; i < n; i++) commonLines.push(l);
  for (const x of vs) { const left = new Map(common); x.v.extra = x.v.lines.filter((l) => { const n = left.get(l) || 0; if (n > 0) { left.set(l, n - 1); return false; } return true; }); }
  shuffle(vs);
  const letters = 'ABCDEFG';
  key[sk] = Object.fromEntries(vs.map((x, i) => [letters[i], x.src]));
  const body = [`## Situation ${sk}`, '', '### Zustand vor dem Zug (gekürzt)', before(R.before), '', '### Eingabe des Spielers', input, '', '### Antwort des Erzählers', R.reply, '', '### In allen Varianten gleich gebucht', ...(commonLines.length ? commonLines : ['- (nichts)']), '', '### Varianten (zusätzlich gebuchte Ereignisse)'];
  vs.forEach((x, i) => { body.push('', `#### Variante ${letters[i]} — ${x.v.status}; von der Engine abgewiesene Vorschläge: ${x.v.rejected}`, ...(x.v.extra.length ? x.v.extra : ['- (keine zusätzliche Buchung)'])); });
  packets.push({ sk, distinct: distinct.size, text: body.join('\n') });
}
fs.writeFileSync(`${D}judge/key.json`, JSON.stringify(key, null, 1));
for (const p of packets) fs.writeFileSync(`${D}judge/${p.sk.replace(':', '_')}.md`, p.text);
console.log(packets.map((p) => `${p.sk}:${p.distinct}:${p.text.length}`).join(' '));
