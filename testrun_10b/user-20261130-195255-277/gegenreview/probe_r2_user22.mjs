// User22 Gegenreview · R2 am Original: M24 (Hüterin liest die Gildenplakette laut, Dole hört zu). M52 entfällt hier:
// ohne die Ankunftsdeltas der Original-Antwort ist Maren im gefalteten Stand nicht anwesend. Der archivierte Chat wird vor der jeweiligen Antwort gefaltet; die Original-Antwort wird mit dem
// Original-Delta und mit korrigierten Deltas über applyWorld angewendet. Aufruf:
// node probe_r2_user22.mjs <engine-root> <originals/chat.jsonl>   (keine Provideranfrage)
import fs from 'node:fs';
const [E, CHAT] = process.argv.slice(2);
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { applyWorld, assertOwnership } = await import(E + '/src/v4/world.js');
// wie im Produkt (world.js OWNERSHIP_ASSERT = false); tests/helpers.js schaltet die Testassertion ein
assertOwnership(false);
const { knows } = await import(E + '/src/knowledge.js');
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const before = (m) => { const f = foldChat(chat, m); if (f.failures?.length) throw new Error(JSON.stringify(f.failures)); return f.state; };
const learn = (x) => ({ type: 'learn', p: 'name', o: 'Alaric', s: 'Alaric', ...x });
function run(m, deltas) {
    const s0 = before(m), keeper = Object.keys(s0.entities).find((id) => /ledger_keeper/.test(id)) || 'npc.ledger_keeper';
    const ds = deltas.map((d, i) => ({ seq: i + 1, ...d }));
    const r = applyWorld(s0, content, { scene: s0.scene.at, expected: {}, deltas: ds }, { msg: m, prose: chat[m].mes });
    const k = (id) => (r.state.entities[id] ? knows(r.state, id, 'f.pc.name') : null);
    return { entity_updates: r.events.filter((e) => e.t === 'entity.updated').map((e) => e.d), rejected: r.rejected.map((x) => `${x.rule}: ${x.why}`), keeper_knows: k('npc.ledger_keeper'), dole_knows: k('npc.dole'), maren_knows: k('npc.maren'),
             sources: Object.fromEntries(['npc.ledger_keeper', 'npc.dole', 'npc.maren'].filter((id) => r.state.knowledge?.[id]?.['f.pc.name']).map((id) => [id, r.state.knowledge[id]['f.pc.name'].source])) };
}
// M24 braucht die Hüterin im Zustand: sie entsteht erst in M24 selbst; die Original-Antwort enthält ihr person.new.
const keeperNew = { type: 'person.new', ref: 'npc.ledger_keeper', name: null, role: 'guard', desc: ['woman in a guild cloak at a plank table ', 'heavy ledger book open before her, brazi'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null };
const out = [
    { case: 'M24_original', why: 'Original-Delta: s = Hüterin (falsches Subjekt), from = Plakette', ...run(24, [keeperNew, learn({ from: 'obj.guild_plate', who: 'npc.ledger_keeper', s: 'npc.ledger_keeper', how: 'witnessed' })]) },
    { case: 'M24_subjekt_richtig_from_plakette', why: 'richtiges Subjekt, from = Plakette (Extractor-Regel extract-5.27)', ...run(24, [keeperNew, learn({ from: 'obj.guild_plate', who: 'npc.ledger_keeper', how: 'witnessed' })]) },
    { case: 'M24_subjekt_richtig_ohne_from', why: 'richtiges Subjekt, ohne from (documentRead über Prosa)', ...run(24, [keeperNew, learn({ from: null, who: 'npc.ledger_keeper', how: 'witnessed' })]) },
    { case: 'M24_hueterin_und_dole', why: 'Hüterin liest (ohne from), dann Dole hört "Alaric." von ihr (told)', ...run(24, [keeperNew, learn({ from: null, who: 'npc.ledger_keeper', how: 'witnessed' }), learn({ from: 'npc.ledger_keeper', who: 'npc.dole', how: 'told' })]) },
    { case: 'M24_nur_dole_ohne_quelle', why: 'Dole ohne from (kein eigener Leser): Kontrollfall', ...run(24, [keeperNew, learn({ from: null, who: 'npc.dole', how: 'witnessed' })]) },
];
console.log(JSON.stringify(out, null, 1));
