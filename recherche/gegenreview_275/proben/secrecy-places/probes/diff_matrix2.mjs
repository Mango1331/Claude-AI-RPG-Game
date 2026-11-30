// Second matrix: hidden facts of places and people at places, hidden Dungeon classification, cross traps, hidden things
// on the ground. Prints every visible difference.
import { foldChat, fixtures, differential, uiSnapshot, diffPaths, ser, T, D, DOM, content } from './lib_ui.mjs';
const FX = fixtures();
const STATES = [
    ['U20@48 part4 (inside)', FX.U20.chat, 49], ['U20@30 part2', FX.U20.chat, 31], ['s07@68 l2 part1', FX.SC.s07_kampf.chat, 69],
    ['s10@88 Catacombs gate', FX.SC.s10_charakter.chat, 89], ['s01@110 town Ashbridge market district', FX.SC.s01_stadt.chat, 111], ['s01@74 the Copper Kettle', FX.SC.s01_stadt.chat, 75], ['s01@90 out (eel weirs)', FX.SC.s01_stadt.chat, 91],
    ['s05@24 on the way', FX.SC.s05_pulse_halt.chat, 25], ['s02 guild hall', FX.SC.s02_gildenbrett.chat, 15], ['s08 market stall', FX.SC.s08_handel.chat, 55], ['s09 east gate with party', FX.SC.s09_party.chat, 41],
    ['U20@11 guild hall before the Dungeon', FX.U20.chat, 12],
];
const realmOf = (t) => DOM.realmOf(t, t.scene.at);
const M2 = {
    'R4 a secret occupation (alchemist) of every person whose place is here': (t) => { const here = t.scene.at; const who = Object.values(t.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && (e.at === here || t.scene.present.includes(e.id))); if (!who.length) return false; t.facts ||= {}; who.forEach((e, i) => { t.facts[`fact.sec_occ_${i}`] = { id: `fact.sec_occ_${i}`, s: e.id, p: 'occupation', o: 'alchemist selling potions', visibility: 'secret', hard: false, since: { turn: 1, minute: 1 } }; }); return `${who.length} people`; },
    'R5 a person he never met whose place is here (a blacksmith)': (t) => { t.entities['npc.secret_smith'] = { id: 'npc.secret_smith', kind: 'npc', name: 'Secret Smith', known_name: null, descriptors: ['blacksmith'], status: 'alive', at: t.scene.at, created: { turn: 1, minute: 1 } }; return 'npc at here, not present'; },
    'R6 a known site of this realm is a true Dungeon he does not know of (classification hidden)': (t) => { const realm = realmOf(t); const p = Object.values(t.places).find((x) => x.kind === 'site' && x.id !== t.scene.at && !x.dungeon && !x.rooms && (x.realm === realm) && !DOM.settlementOf(t, x.id) && !(x.tags || []).includes('guild_hall')); if (!p) return false; p.dungeon = { real: true, theme: 'SECRETTHEME cult warrens', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] }; p.rooms = true; return p.id; },
    'R6b the place he stands at (out in the land) is a true Dungeon he does not know of': (t) => { const p = t.places[t.scene.at]; if (!p || p.dungeon || D.dungeonOf(t, p.id) || DOM.settlementOf(t, p.id) || p.kind === 'realm') return false; p.dungeon = { real: true, theme: 'SECRETTHEME cult warrens', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] }; p.rooms = true; return p.id; },
    'R7 hidden fields on every known Dungeon (a hidden third level, a hidden holder)': (t) => { let n = 0; for (const p of Object.values(t.places).filter((x) => x.dungeon?.real)) { p.dungeon = { ...p.dungeon, levels: { ...p.dungeon.levels, 3: { min: 'C', max: 'B' } }, hidden: [...(p.dungeon.hidden || []), 'level:3'] }; n++; } return n ? `${n}` : false; },
    'R9 a place of this realm nobody mentioned (exists in the place store, by content)': (t) => { const realm = realmOf(t); if (!realm) return false; const id = `${realm}.secret_grove`; t.places[id] = { id, name: 'SECRETPLACE grove', kind: 'site', parent: realm, realm, tags: [], by: 'content' }; return id; },
    'R9b a place of this town nobody mentioned (exists in the place store, by reply)': (t) => { const town = DOM.settlementOf(t, t.scene.at); if (!town) return false; const id = `${town}.secret_cellar_bar`; t.places[id] = { id, name: 'SECRETPLACE cellar bar', kind: 'site', parent: town, realm: t.places[town].realm, tags: [], by: 'reply' }; return id; },
    'O1 things here inside a container he has not found (hidden feature) and in a locked one': (t) => { t.features ||= {}; t.objects ||= {}; t.features['feat.cache'] = { id: 'feat.cache', at: t.scene.at, name: 'SECRETCACHE under the floor', kind: 'obstacle', hidden: true, status: 'active', trigger: null, since: { turn: 1, minute: 1 }, history: [] }; t.objects['obj.secret_gold'] = { id: 'obj.secret_gold', name: 'SECRETLOOT gold idol', qty: 1, holder: { loc: t.scene.at }, in: 'feat.cache' }; return 'object in hidden cache'; },
    'O2 a thing lying here inside a hidden trap feature already spent (still hidden)': (t) => { t.features ||= {}; t.objects ||= {}; t.features['feat.cache2'] = { id: 'feat.cache2', at: t.scene.at, name: 'SECRETCACHE niche', kind: 'obstacle', hidden: true, status: 'passed', trigger: null, since: { turn: 1, minute: 1 }, history: [] }; t.objects['obj.secret_gem'] = { id: 'obj.secret_gem', name: 'SECRETLOOT gem', qty: 1, holder: { loc: t.scene.at }, in: 'feat.cache2' }; return 'object in hidden opened cache'; },
    'O3 things lying in other rooms and places': (t) => { t.objects ||= {}; let n = 0; for (const p of Object.values(t.places)) { if (p.id === t.scene.at || p.kind === 'realm') continue; t.objects[`obj.far_${n}`] = { id: `obj.far_${n}`, name: `SECRETLOOT far ${n}`, qty: 1, holder: { loc: p.id } }; n++; } return `${n}`; },
};
for (const [name, chat, n] of STATES) {
    const s = foldChat(chat, n).state;
    for (const [m, fn] of Object.entries(M2)) {
        const r = differential(s, fn);
        if (r.skipped) continue;
        console.log(`${r.diffs.length ? 'DIFF ' : 'same '} ${name}  ×  ${m}  (${r.note})`);
        for (const d of r.diffs.slice(0, 14)) console.log('       ', d.length > 700 ? d.slice(0, 700) + '…' : d);
        if (r.diffs.length > 14) console.log(`        … ${r.diffs.length - 14} more`);
    }
}
// F6: a hidden trap across a known way (trigger cross, on that way's own, known and passed, feature)
console.log('\n--- F6 cross traps (base: a known, passed door on every known way; then a hidden trap across each)');
for (const [name, chat, n] of STATES.slice(0, 3)) {
    const base = structuredClone(foldChat(chat, n).state);
    let i = 0;
    for (const l of Object.values(base.links)) if (!l.hidden && !l.feature) { base.features[`feat.door${i}`] = { id: `feat.door${i}`, at: l.a, name: `old door ${i}`, kind: 'obstacle', hidden: false, status: 'passed', trigger: null, since: { turn: 1, minute: 1 }, found: { turn: 1, minute: 1, how: 'seen' }, history: [] }; l.feature = `feat.door${i}`; i++; }
    const r = differential(base, (t) => { let k = 0; for (const l of Object.values(t.links)) if (l.feature) { t.features[`feat.cross${k}`] = { id: `feat.cross${k}`, at: l.b, name: `SECRETTRAP wire ${k}`, kind: 'hazard', hidden: true, status: 'active', trigger: 'cross', on: l.feature, stat: 'AGI', difficulty: 'hard', harm: 'hp', since: { turn: 1, minute: 1 }, history: [] }; k++; } return `${k} cross traps`; });
    console.log(`${r.diffs.length ? 'DIFF ' : 'same '} ${name} × F6 (${r.note})`); for (const d of r.diffs.slice(0, 8)) console.log('       ', d.slice(0, 500));
}
