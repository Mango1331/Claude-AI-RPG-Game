// Fachplan §3.1 (2), case 38, GPR3, D10: hidden traps, hidden bars and hidden ways must not change the target set, its
// order, its texts or its lock state. Own check over archived states: (1) every state that holds a hidden feature or a
// hidden way: options with it against options without it; (2) synthetic: for every inside state a hidden trap and a
// hidden bar planted on each room and way of the known way out.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, SC, loadChatJsonl, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const DUN = await import(pathToFileURL(path.join(ENGINE, 'src/v4/dungeon.js')).href);
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
for (const d of fs.readdirSync(root)) for (const f of ['chat.jsonl.gz', 'chat.jsonl']) { const p = path.join(root, d, f); if (fs.existsSync(p)) { try { chats.push([d, loadChatJsonl(p)]); } catch {} break; } }
const strip = (s) => { const t = TO.travelOptions(s, content); return JSON.stringify({ blocked: t.blocked, sit: t.situation?.kind, groups: t.groups.map((g) => [g.key, g.options.map((o) => o.key)]), options: t.options.map(({ key, kind, to, gate, enter, label, sub, tags, disabled, group, rank, scope, more, party }) => ({ key, kind, to, gate, enter, label, sub, tags, disabled, group, rank, scope, more, party })) }); };
let states = 0, withHiddenF = 0, withHiddenL = 0, diffF = 0, diffL = 0, inside = 0, planted = 0, diffPlanted = 0; const ex = [];
for (const [name, chat] of chats) {
    for (let n = 1; n < chat.length; n++) {
        if (chat[n].is_user || chat[n].is_system) continue;
        let s; try { s = foldChat(chat.slice(0, n + 1)).state; } catch { continue; }
        if (!s?.scene?.at || !s.entities?.pc?.sheet) continue;
        states++;
        const base = strip(s);
        const hf = Object.values(s.features || {}).filter((f) => f.hidden);
        if (hf.length) {
            withHiddenF++;
            const w = structuredClone(s); for (const f of hf) { delete w.features[f.id]; for (const l of Object.values(w.links || {})) if (l.feature === f.id) delete l.feature; }
            if (strip(w) !== base) { diffF++; if (ex.length < 5) ex.push(`${name}#${n} hidden features ${hf.map((f) => f.id + ':' + f.kind).join(',')}`); }
        }
        const hl = Object.values(s.links || {}).filter((l) => l.hidden);
        if (hl.length) {
            withHiddenL++;
            const w = structuredClone(s); for (const l of hl) delete w.links[l.id];
            if (strip(w) !== base) { diffL++; if (ex.length < 5) ex.push(`${name}#${n} hidden links ${hl.map((l) => l.id).join(',')}`); }
        }
        const sit = TO.travelSituation(s);
        if (sit.kind === 'inside' && (n % 3 === 0)) {
            inside++;
            const way = DUN.wayBetween(s, s.scene.at, sit.root || sit.complex);
            if (!way.path) continue;
            for (let i = 1; i < way.path.length; i++) {
                // a hidden trap in the room, a hidden trap across the way into it, a hidden bar on that way
                for (const kind of ['enter', 'cross', 'bar']) {
                    const w = structuredClone(s);
                    const link = Object.values(w.links).find((l) => l.id === way.ways[i - 1]?.id);
                    if (kind === 'enter') w.features['feat.901'] = { id: 'feat.901', at: way.path[i], name: 'planted plate', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null };
                    else if (!link || link.feature) continue;
                    else if (kind === 'cross') { w.features['feat.902'] = { id: 'feat.902', at: way.path[i - 1], name: 'planted door', kind: 'obstacle', hidden: false, status: 'passed' }; link.feature = 'feat.902'; w.features['feat.903'] = { id: 'feat.903', at: way.path[i - 1], name: 'planted wire', kind: 'hazard', hidden: true, status: 'active', trigger: 'cross', on: 'feat.902', harm: 'hp', difficulty: 'hard' }; }
                    else { w.features['feat.904'] = { id: 'feat.904', at: way.path[i - 1], name: 'planted hidden bar', kind: 'obstacle', hidden: true, status: 'active' }; link.feature = 'feat.904'; }
                    planted++;
                    // the comparison state for 'cross' holds the visible passed door too (only the hidden wire differs)
                    let ref = base;
                    if (kind === 'cross') { const r = structuredClone(w); delete r.features['feat.903']; ref = strip(r); }
                    if (strip(w) !== ref) { diffPlanted++; if (ex.length < 8) ex.push(`${name}#${n} planted ${kind} at ${way.path[i]}`); }
                }
            }
        }
    }
}
console.log(`chats ${chats.length} | reply states ${states}`);
console.log(`states with a hidden feature: ${withHiddenF}, options differ without it: ${diffF}`);
console.log(`states with a hidden way: ${withHiddenL}, options differ without it: ${diffL}`);
console.log(`inside states sampled: ${inside}, planted hidden traps/bars on the known way out: ${planted}, options differ: ${diffPlanted}`);
for (const e of ex) console.log('  ', e);
