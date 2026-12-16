import fs from 'node:fs'; import zlib from 'node:zlib';
const t = JSON.parse(zlib.gunzipSync(fs.readFileSync('turns_f4.json.gz')));
// names of NPCs per campaign from cards "• Name [npc.id]" or "Name [npc.id]"
const names = {};
for (const r of t) for (const m of r.next.matchAll(/(?:^|\n)[•\-]?\s*([A-Z][\w’' .-]{1,40}?) \[(npc\.[\w.]+)\]/g)) (names[r.k] ||= new Map()).set(m[2], m[1].trim());
let cases = 0, withCard = 0, nameOnly = 0, missing = 0; const ex = [];
for (const r of t) {
  const input = r.narrator.messages.filter((m) => m.role === 'user').at(-1).content;
  const here = (r.next.match(/HERE NOW — ([^\n]*)/) || [, ''])[1];
  for (const [id, name] of names[r.k] || []) {
    const first = name.split(' ')[0];
    if (first.length < 4 || /^(Clerk|Guard|Temple|The|Innkeeper)$/i.test(first)) continue;
    if (!new RegExp(`\\b${first}\\b`).test(input) || here.includes(`[${id}]`)) continue;
    cases++;
    const card = r.next.includes(`[${id}]`);
    if (card) withCard++; else if (r.next.includes(first)) nameOnly++; else { missing++; }
    if (ex.length < 12) ex.push(`${r.k}/${r.step.split('/')[1]} ${name} [${id}] card:${card} nameInBlock:${r.next.includes(first)} input: ${input.slice(0, 90)}`);
  }
}
console.log({ cases, withCard, nameOnly, missing });
console.log(ex.join('\n'));
