import { SC, chatOf, foldChat, rec, travel, content } from './lib.mjs';
const id = process.argv[2] || 's05_pulse_halt';
const chat = chatOf(id);
console.log(id, 'len', chat.length, 'source', SC[id].source, 'index', SC[id].index);
for (let i = Math.max(0, chat.length - 6); i < chat.length; i++) {
  const m = chat[i]; const r = rec(m);
  console.log(`#${i} user=${m.is_user} mes=${JSON.stringify(String(m.mes).slice(0, 160))}`);
  const ex = r?.events?.find((e) => e.t === 'extract.result' || e.t === 'report.parsed' || e.t === 'world.reported');
  const o = r?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
  if (o) console.log('   gos', JSON.stringify(o.auth?.gos?.map((g) => ({ to: g.to, mode: g.mode, stop: g.stop }))), 'pulse', JSON.stringify(o.auth?.pulse && { rolled: o.auth.pulse.rolled, reason: o.auth.pulse.reason, open: o.auth.pulse.open }));
  if (r?.events) console.log('   events', r.events.map((e) => e.t).join(','));
}
const s = foldChat(chat).state;
console.log('at', s.scene.at, s.places[s.scene.at]?.name, 'approaching', s.scene.approaching, 'approaching_at', s.scene.approaching_at, 'inputs', JSON.stringify(s.inputs?.slice(-3)));
const t = travel.travelOptions(s, content);
for (const o of t.options.slice(0, 12)) console.log(`  [${o.group}] ${o.label} -> ${JSON.stringify(o.to)} ${o.kind}`);
