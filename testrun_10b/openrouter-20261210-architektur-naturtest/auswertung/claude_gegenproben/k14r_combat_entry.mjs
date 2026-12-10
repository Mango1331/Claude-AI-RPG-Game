// TEMPORÄRE GEGENPROBE (Claude-Gegenreview, kein Produktcode): K14-R #50 Kampfeinstieg am Originalzustand.
import fs from 'node:fs';
const R = process.env.ROOT;
const { foldChat } = await import(R + '/src/host.js');
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { playerTurn } = await import(R + '/src/engine.js');
const content = await loadProductContent();
const raw = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l => JSON.parse(l));
const chat = raw.slice(1);
const upto = Number(process.argv[3]);
const f = foldChat(chat, upto);
const s = f.state;
console.log('fold errors', f.errors?.length, 'turn', s.turn, 'scene.at', s.scene.at);
const wolf = process.argv[4];
console.log('positions', JSON.stringify(s.scene.positions?.[wolf]), 'awareness', s.scene.awareness?.[wolf], 'encounter', !!s.encounter);
const skill = process.argv[5];
for (const band of [null, 'SHORT', 'MEDIUM']) {
  const st = structuredClone(s);
  if (band) st.scene.positions[wolf] = { ...(st.scene.positions[wolf] || {}), band };
  const phase = [{ kind: 'move', dir: 'closer', target: wolf }, { kind: 'attack', skill, target: wolf }];
  const intent = { kind: 'attack', skill, target: wolf, phase };
  try {
    const r = playerTurn(st, content, 'probe', { intent, c: true });
    const o = r.outcome || r;
    console.log('band', band || '(as folded)', '->', o.kind, o.illegal || '', (o.records || []).map(x => x.kind + (x.illegal ? '!' + x.illegal : '')).join(','), r.events ? r.events.filter(e=>e.t==='encounter.started'||e.t==='scene.position').length : '');
  } catch (e) { console.log('band', band, 'ERR', e.message.slice(0, 300)); }
  // single attack without move for comparison
}
