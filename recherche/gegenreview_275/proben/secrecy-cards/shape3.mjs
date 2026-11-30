import { mod, loadJsonl } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const cut = (x, n = 700) => JSON.stringify(x)?.slice(0, n);
let shown = 0;
const evTypes = {};
for (const [name, chat] of chatSet()) {
    const s = foldChat(chat).state;
    for (const m of chat) for (const e of m.extra?.avereth?.events || []) evTypes[e.t] = (evTypes[e.t] || 0) + 1;
    const rel = Object.values(s.relations || {});
    const conc = chat.flatMap((m) => (m.extra?.avereth?.events || []).filter((e) => e.t === 'scene.concealed' && e.d.ids.some((x) => x !== 'pc')));
    const hiddenF = Object.values(s.features || {}).filter((f) => f.hidden).length, hiddenL = Object.values(s.links || {}).filter((l) => l.hidden).length;
    const kn0 = Object.values(s.entities).filter((e) => e.known_name === '').length, knNull = Object.values(s.entities).filter((e) => e.known_name === null && e.name).length;
    const eng = Object.values(s.entities).filter((e) => e.source?.kind === 'engine').length;
    console.log(name.slice(-50).padEnd(50), 'rel', rel.length, 'concealedNPC', conc.length, 'hiddenFeat', hiddenF, 'hiddenLink', hiddenL, 'known_name""', kn0, 'known_name null+name', knNull, 'engineEnt', eng, 'dungeons', Object.keys(s.dungeons || {}).length, 'party', Object.keys(s.party?.members || {}).length, 'claims', Object.keys(s.party?.claims || {}).length, 'decisions', (s.decisions || []).length);
    if (rel.length && shown < 2) { console.log('  REL', cut(rel[0])); shown++; }
}
console.log(Object.entries(evTypes).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' '));
