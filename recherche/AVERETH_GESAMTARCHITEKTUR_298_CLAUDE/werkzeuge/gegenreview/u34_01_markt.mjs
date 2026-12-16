// Gegenreview U34-01 (synthetische Offline-Gegenprobe, Mock-Planer/-Extractor der Produkttests, keine Modellaufrufe).
// Aufruf aus avereth-engine/ (A0 6a32b6ca): node <pfad>/u34_01_markt.mjs
// Ergebnis auf A0: der Gang zu einem noch unbekannten Stadtteil wird gebucht ("booked: place not known yet"), die Ortszeile
// der Antwort (neuer district unter loc.alderwatch, alaric_here true) wird still verworfen (extract.applied.snaps:
// "use an established address or a local site", world.js:276); er bleibt in der Gildenhalle. Kein delta.rejected, kein Panel.
const A = process.env.A0 || '/home/user/a0/avereth-engine';
const L = await import(A + '/tests/v4/chain_lib.js');
const { say } = await import(A + '/tests/v4/patch8_lib.js');
const PLACE = (o) => JSON.stringify({ type: 'place', ref: null, name: 'the market district', kind: 'district', parent: 'loc.alderwatch', desc: null, known: 'here', alaric_here: true, ...o });
async function run(label, cmds, lines) {
  const { g } = await L.registered({ board: null });
  await say(g, 'I leave looking for the market district', ...cmds);
  const u = g.chat.at(-1);
  const resolved = (u.extra?.avereth?.events || []).filter(e => e.t === 'cmd.resolved').map(e => `${e.d.type}:${e.d.status}:${e.d.reason || ''}`);
  await g.reply('Alaric leaves the hall and walks down to the market district, where shops and an inn line the square.', lines);
  const r = g.chat.at(-1).extra?.avereth;
  const evs = (r.events || []).map(e => e.t);
  const snaps = (r.events || []).find(e => e.t === 'extract.applied')?.d?.snaps || [];
  console.log(label, '| Plan', resolved.join(' ; '), '| Antwort', evs.join(', '), '| snaps', JSON.stringify(snaps), '| Ort', g.state().scene.at);
}
const go = { type: 'go', to: { new: 'the market district' }, quote: 'leave looking for the market district' };
await run('A Gang + Ortszeile', [go], PLACE({}));
await run('B erledigter/ungültiger Abgabeschritt + Gang', [{ type: 'quest.turn_in', quest: 'quest.nonexistent', quote: 'its all done' }, go], PLACE({}));
await run('C Gang + Ortszeile + Antwortzeile', [go], [PLACE({}), L.ANSWER(1, { arrived: true, with: null })].join('\n'));
