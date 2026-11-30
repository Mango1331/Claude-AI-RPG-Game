// Q3: what the map tells: notes of rooms (found, spent, hidden traps), a room he only heard of, creatures left,
// the size of the drawing, the stubs.
import { foldChat, fixtures, M, MS, D, T, SEC, content } from './lib_ui.mjs';
const FX = fixtures();
const brief = (m) => m.nodes.map((n) => `${n.name}${n.here ? '*' : ''}${n.visited ? '' : '(seen)'} L${n.level}${n.notes.length ? ` notes[${n.notes.map((x) => `${x.name}:${x.kind}:${x.status}`).join(';')}]` : ''}${n.danger ? ` danger${n.danger}` : ''}${n.travel ? ` go${n.travel.disabled ? '(X)' : ''}` : ''}`).join(' | ');
const size = (h) => /viewBox="0 0 (\d+) (\d+)"/.exec(h).slice(1).join('x');
for (const [name, n] of [['U20@30 (he stands in part 2; its trap feat.1 is hidden, active)', 31], ['U20@48 (trap still hidden, behind him)', 49], ['U20@52 (feat.1 sprung and avoided at message 50: found, disabled)', 53]]) {
    const s = foldChat(FX.U20.chat, n).state, m = M.dungeonMapModel(s, content), h = MS.dungeonMapHtml(m);
    console.log(`\n${name}\n  features in state: ${Object.values(s.features).map((f) => `${f.id}@${f.at.split('.').pop()} hidden=${f.hidden} ${f.status}`).join(', ')}\n  map: ${brief(m)}\n  stubs: ${m.stubs.map((x) => x.label + (x.disabled ? ` [${x.disabled}]` : '')).join(' | ') || '—'}; svg ${size(h)}; "swept ring" in the markup: ${/swept ring/.test(h)}`);
}
// a room he only heard of (a report names a room of the Dungeon): what the map shows
{
    const s = structuredClone(foldChat(FX.U20.chat, 49).state);
    s.places['loc.old_crown_catacombs.the_bier_chamber'] = { id: 'loc.old_crown_catacombs.the_bier_chamber', name: 'the Bier Chamber', kind: 'interior', parent: 'loc.old_crown_catacombs', realm: 'realm.valedorn_crown', tags: [], by: 'reply', known: 'reported', reports: [{ by: null, how: 'told', where: 'deep in the catacombs', turn: 5, minute: 500 }] };
    const m = M.dungeonMapModel(s, content), h = MS.dungeonMapHtml(m);
    const node = m.nodes.find((x) => x.name === 'the Bier Chamber');
    console.log(`\nA room known only by report: node ${JSON.stringify(node)}\n  its title in the drawing: ${/<title>(the Bier Chamber[^<]*)<\/title>/.exec(h)?.[1]}\n  list: ${M.mapLines(m).join(' / ')}\n  #map (the same source): ${D.mapText(s, 'loc.old_crown_catacombs').split('\n').filter((l) => /Bier|unknown/.test(l)).join(' / ')}\n  offered as a destination: ${JSON.stringify(T.travelById(s, content, node.id))}`);
}
// creatures he left in a room he went through: the known danger (map and the way out)
{
    const s = structuredClone(foldChat(FX.U20.chat, 49).state);
    s.entities['mon.left1'] = { id: 'mon.left1', kind: 'creature', species: 'ghoul', descriptors: ['ghoul'], status: 'alive', left: { at: 'loc.old_crown_catacombs.l1_s2', minute: s.clock.minute, turn: s.turn, leg: false } };
    const m = M.dungeonMapModel(s, content);
    const t = T.travelOptions(s, content);
    console.log(`\nA creature he left in part 2 (known): map ${brief(m)}\n  Wege & Ziele: ${t.options.map((o) => `${o.label}${o.disabled ? ` [GESPERRT: ${o.disabled}]` : ''}`).join(' | ')}`);
}
