// Turn card against the state difference and the events (F6 numbers, D5 only-when-changed), over the archive set.
import fs from 'node:fs';
import { mod, content as loadContent, R } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const { deriveCharacter } = await mod('src/derived.js');
const { carriedObjects, heldUnits } = await mod('src/v4/trade.js');
const content = await loadContent();
const per = content.rules.progression.xp_to_next_per_level;
const cum = (sh) => { let t = sh.xp || 0; for (let l = 1; l < sh.level; l++) t += l * per; return t; };
const T = { pairs: 0, shown: 0, empty: 0, xpMismatch: [], sheetLag: [], missed: [], unpaired: [], questTrans: {}, groups: {}, detailKinds: {}, checkTexts: {}, noteTexts: {}, peopleChips: 0, orphanReplyChange: [] };
const unitsMap = (s) => new Map(carriedObjects(s, content).map((o) => [o.id, heldUnits(s, o.id)]));
function material(b, a) {
    const out = [];
    const x = a.entities.pc.sheet, y = b.entities.pc.sheet;
    if (a.scene.at !== b.scene.at) out.push('place');
    if ((a.clock?.minute ?? 0) !== (b.clock?.minute ?? 0)) out.push('time');
    for (const k of ['hp', 'mp', 'sta', 'xp', 'level', 'coin_cp', 'free_points']) if ((x[k] ?? 0) !== (y[k] ?? 0)) out.push(k);
    const u1 = unitsMap(a), u0 = unitsMap(b);
    if ([...new Set([...u1.keys(), ...u0.keys()])].some((k) => (u1.get(k) || 0) !== (u0.get(k) || 0))) out.push('items');
    if (JSON.stringify(x.equipment) !== JSON.stringify(y.equipment)) out.push('equipment');
    if (Object.keys(x.skills || {}).join() !== Object.keys(y.skills || {}).join()) out.push('skills');
    if (JSON.stringify(Object.values(a.quests || {}).map((q) => [q.id, q.status])) !== JSON.stringify(Object.values(b.quests || {}).map((q) => [q.id, q.status]))) out.push('quests');
    if (JSON.stringify(x.stats) !== JSON.stringify(y.stats)) out.push('stats');
    if (JSON.stringify(Object.keys(x.passives || {})) !== JSON.stringify(Object.keys(y.passives || {})) || JSON.stringify(x.passives || null) !== JSON.stringify(y.passives || null)) out.push('passives');
    if ((x.class || '') !== (y.class || '') || JSON.stringify(x.class_feature || null) !== JSON.stringify(y.class_feature || null)) out.push('class');
    const c1 = a.encounter?.combatants?.pc?.current, c0 = b.encounter?.combatants?.pc?.current;
    if (c1 && c0 && (c1.hp !== c0.hp || c1.mp !== c0.mp || c1.sta !== c0.sta)) out.push('fightResources');
    if (!!a.encounter !== !!b.encounter) out.push(a.encounter ? 'fightStarted' : 'fightEnded');
    if (a.entities.pc.status !== b.entities.pc.status) out.push('pcStatus');
    return out;
}
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    const pairs = turnPairs(chat, 99999); const inPair = new Set(pairs.map(([, r]) => r));
    for (let i = 0; i < chat.length; i++) {
        const s = st[i]; if (!s?.entities?.pc?.sheet) continue;
        const c = s.encounter?.combatants?.pc?.current;
        if (c && (c.hp !== s.entities.pc.sheet.hp || c.mp !== s.entities.pc.sheet.mp || c.sta !== s.entities.pc.sheet.sta)) T.sheetLag.push({ name, i, fight: [c.hp, c.mp, c.sta], sheet: [s.entities.pc.sheet.hp, s.entities.pc.sheet.mp, s.entities.pc.sheet.sta] });
        // a reply (or panel) outside every pair that changes something material
        if (!chat[i].is_user && !chat[i].avereth_inactive && !inPair.has(i) && i > 0 && st[i - 1]?.entities?.pc?.sheet) { const m = material(st[i - 1], s); if (m.length) T.orphanReplyChange.push({ name, i, m, prevUser: !!chat[i - 1].is_user, sys: !!chat[i].is_system }); }
    }
    for (const [u, r] of pairs) {
        const b = u > 0 ? st[u - 1] : empty, a = st[r];
        if (!b?.entities?.pc?.sheet || !a?.entities?.pc?.sheet) continue;
        T.pairs++;
        const player = chat[u].extra?.avereth || null, answer = chat[r].extra?.avereth || null;
        const m = turnChanges(b, a, player, answer, content);
        const html = turnCardHtml(m); if (html) T.shown++; else T.empty++;
        for (const it of m.items) T.groups[`${it.group}/${it.tone}`] = (T.groups[`${it.group}/${it.tone}`] || 0) + 1;
        for (const d of m.details) { const k = d.replace(/\d+(\.\d+)?/g, 'N').replace(/^.*?: /, '<what>: '); T.detailKinds[k] = (T.detailKinds[k] || 0) + 1; }
        for (const it of m.items.filter((x) => x.group === 'check')) T.checkTexts[it.text.replace(/: .*/, ': …')] = (T.checkTexts[it.text.replace(/: .*/, ': …')] || 0) + 1;
        for (const it of m.items.filter((x) => x.group === 'note')) { const k = it.text.replace(/„.*?“/g, '„…“').replace(/: .*$/, ': …').slice(0, 90); T.noteTexts[k] = (T.noteTexts[k] || 0) + 1; }
        T.peopleChips += m.items.filter((x) => x.group === 'people').length;
        // XP: the chip against the true gain
        const trueGain = cum(a.entities.pc.sheet) - cum(b.entities.pc.sheet);
        const chip = m.items.find((x) => /^XP \+/.test(x.text));
        const shown = chip ? Number(chip.text.slice(4)) : 0;
        if (shown !== trueGain) T.xpMismatch.push({ name, u, r, shown, trueGain, before: [b.entities.pc.sheet.level, b.entities.pc.sheet.xp], after: [a.entities.pc.sheet.level, a.entities.pc.sheet.xp] });
        // D5 in both directions: a material change without a card
        const mat = material(b, a);
        if (mat.length && !m.items.length) T.missed.push({ name, u, r, mat });
        const covered = (k) => m.items.some((x) => ({ place: x.group === 'where', time: x.group === 'time', hp: /^HP /.test(x.text), mp: /^MP /.test(x.text), sta: /^STA /.test(x.text), xp: x.group === 'xp', level: /^Stufe/.test(x.text), coin_cp: x.group === 'coin', items: x.group === 'items', equipment: /^(Ausgerüstet|Abgelegt)/.test(x.text), skills: /^Neue Fähigkeit/.test(x.text), quests: x.group === 'quest' }[k]));
        for (const k of mat) if (!covered(k) && !['fightStarted', 'fightEnded'].includes(k)) (T.uncovered ||= {})[k] = ((T.uncovered ||= {})[k] || 0) + 1, (T.uncoveredEx ||= {})[k] ||= { name, u, r, items: m.items.map((x) => x.text) };
        for (const q of Object.values(a.quests || {})) { const p = b.quests?.[q.id]; if ((p?.status || 'none') !== q.status) { const k = `${q.kind || '-'}: ${p?.status || 'none'} -> ${q.status}`; const txt = m.items.filter((x) => x.group === 'quest' && x.text.endsWith(q.title)).map((x) => x.text.replace(/: .*/, '')).join('|') || '(nothing)'; T.questTrans[`${k} => ${txt}`] = (T.questTrans[`${k} => ${txt}`] || 0) + 1; } }
    }
}
fs.writeFileSync(`${R}/agents/secrecy-cards/consistency_result.json`, JSON.stringify(T, null, 1));
console.log('pairs', T.pairs, 'shown', T.shown, 'empty', T.empty);
console.log('xpMismatch', T.xpMismatch.length, JSON.stringify(T.xpMismatch.slice(0, 6)));
console.log('sheetLag (fight resources differ from sheet)', T.sheetLag.length, JSON.stringify(T.sheetLag.slice(0, 4)));
console.log('missed (material change, empty card)', T.missed.length, JSON.stringify(T.missed.slice(0, 8)));
console.log('uncovered kinds', T.uncovered, JSON.stringify(T.uncoveredEx, null, 0)?.slice(0, 2500));
console.log('orphan reply changes', T.orphanReplyChange.length, JSON.stringify(T.orphanReplyChange.slice(0, 10)));
console.log('groups', T.groups);
console.log('checkTexts', T.checkTexts);
console.log('noteTexts', T.noteTexts);
console.log('detailKinds', T.detailKinds);
console.log('questTrans', T.questTrans);
console.log('people chips', T.peopleChips);
