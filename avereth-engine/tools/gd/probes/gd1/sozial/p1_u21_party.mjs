// Probe 1: real User21 (.276) party run: who earned what (XP, gold), companion levels, regard notes, agenda facts
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const content = await loadProductContent();
const gz = (name) => gunzipSync(fs.readFileSync(E + '/tests/v4/fixtures/' + name)).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
for (const name of ['user21_276.jsonl.gz', 'user22_277.jsonl.gz']) {
  const chat = gz(name);
  const s = foldChat(chat, chat.length - 1).state;
  console.log('=====', name, 'messages', chat.length, 'turn', s.turn);
  const pc = s.entities.pc.sheet;
  console.log('PC L' + pc.level, 'xp', pc.xp, 'gold', pc.gold);
  for (const m of Object.values(s.party?.members || {})) {
    const e = s.entities[m.who]; const sh = e?.sheet;
    console.log(' member', m.who, e?.name, m.mode, sh ? `L${sh.level} ${sh.class} xp ${sh.xp} gold ${sh.gold}` : 'no sheet', 'spans', (m.spans||[]).length);
  }
  // XP events per id
  const xp = {}; const gold = {};
  for (const msg of chat) for (const r of (msg.extra?.avereth?.records || [])) for (const e of (r.events || [])) {
    if (e.t === 'xp.changed') xp[e.d.id] = (xp[e.d.id] || 0) + e.d.amount;
  }
  console.log(' xp by id (from records)', xp);
  const claims = Object.values(s.party?.claims || {}).map((c) => `${c.who}:${c.paid}/${c.amount}`);
  console.log(' claims', claims.join(', '));
  const regard = (s.memories || []).filter((m) => m.regard).map((m) => `${m.regard.holder} ${m.regard.facet}: ${m.regard.note}`);
  console.log(' regard notes', regard.length, regard.slice(0, 6));
  const agenda = Object.values(s.facts || {}).filter((f) => f.p === 'agenda').map((f) => `${f.s}: ${f.o}`);
  console.log(' agenda facts', agenda);
  const rel = Object.values(s.relations || {}).map((r) => `${r.id}=${r.value}`);
  console.log(' relations', rel.slice(0, 10));
  const threads = Object.values(s.threads || {}).map((t) => `${t.kind}/${t.status}: ${String(t.text).slice(0, 60)}`);
  console.log(' threads', threads.length, threads.slice(0, 8));
}
