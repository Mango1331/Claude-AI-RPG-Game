// Blind narrator packets: per situation the player's message, the recent history, the engine block and every candidate
// reply under a random label. The key (label → variant) is written outside the packet directory.
import fs from 'node:fs';
import { turns, shuffle } from './select.mjs';
const D = new URL('.', import.meta.url).pathname;
const files = (process.env.JFILES || 'E5,E6,E7,E8').split(',').map(e => `${D}results/${e}.jsonl`).filter(f => fs.existsSync(f));
const rows = files.flatMap(f => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(JSON.parse)).filter(r => r.ok && r.role === 'narrator');
const byKey = new Map(turns.map(t => [t.key, t]));
fs.mkdirSync(`${D}${process.env.JDIR || 'judge'}/packets`, { recursive: true });
const key = {};
let seed = 1;
for (const sit of [...new Set(rows.map(r => r.situation))]) {
  const t = byKey.get(sit);
  const msgs = t.narr.request.messages;
  const eng = msgs.findIndex(m => String(m.content).startsWith('[AVERETH ENGINE'));
  const start = msgs.findIndex(m => m.content === '[Start a new Chat]');
  const hist = msgs.slice(start + 1, eng);
  const cands = [{ variant: 'ORIG', content: t.narr.response.text }, ...rows.filter(r => r.situation === sit).map(r => ({ variant: `${r.variant}#${r.rep}`, content: r.content }))];
  const order = shuffle(cands, (Number(process.env.JSEED || 1000)) + seed++);
  key[sit] = {};
  const parts = [`# Situation ${sit}\n`, `## Recent story (verbatim history the narrator saw; the last user line is the player's current message)\n`,
    ...hist.map(m => `**${m.role === 'user' ? 'PLAYER' : 'NARRATOR'}:** ${m.content}\n`),
    `## Engine block for this turn (authoritative game state the narrator had to follow)\n\n\`\`\`\n${msgs[eng].content}\n\`\`\`\n`,
    `## Candidate replies (${order.length}, random order)\n`];
  order.forEach((c, i) => { const label = `R${String(i + 1).padStart(2, '0')}`; key[sit][label] = c.variant; parts.push(`### ${label}\n\n${c.content.trim()}\n`); });
  fs.writeFileSync(`${D}${process.env.JDIR || 'judge'}/packets/${sit.replace(':', '_')}.md`, parts.join('\n'));
}
fs.writeFileSync(`${D}${process.env.JKEY || 'judge_key.json'}`, JSON.stringify(key, null, 1));
console.log(Object.entries(key).map(([s, k]) => `${s}:${Object.keys(k).length}`).join(' '));
