// Q2: previewCommand as the system actions use it (systemPreview): preview against the real #command, on every calm
// fixture state; and previewCommand over every command type for exceptions and state changes
import { load, scenarios, user20, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync } = await load(root);
const { inventoryModel, presentModel } = await import(`${root}/src/ui/model/panes.js`);
const { systemPreview } = await import(`${root}/src/ui/model/system_actions.js`);
const { previewCommand, COMMAND_TYPES } = await import(`${root}/src/v4/commands.js`);
const SC = scenarios(root);
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: user20(root).chat };
const st = { states: 0, previews: 0, ok: 0, refused: 0, generic: 0, mismatch: 0, mutated: 0 };
const seen = new Set();
for (const [name, chat] of Object.entries(chats)) for (let n = 1; n <= chat.length; n++) {
    if (n < chat.length && !chat[n]?.is_user) continue;
    const base = chat.slice(0, n), s = foldChat(base).state;
    if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
    st.states++;
    const inv = inventoryModel(s, content, {}), pm = presentModel(s, content);
    const cands = [];
    for (const i of inv.groups.flatMap((g) => g.items)) {
        if (i.useAs === 'system') cands.push([`#use ${i.id}`, { type: 'use', object: i.id, qty: 1 }]);
        if (i.equippable) cands.push([`#equip ${i.id}`, { type: 'equip', object: i.id }]);
        if (i.drop) cands.push([`#drop ${i.id}`, { type: 'drop', object: i.id }]);
    }
    for (const w of inv.worn) { const r = s.entities.pc.sheet.equipment[w.slot]; const ref = typeof r === 'string' ? r : r?.object || r?.id; cands.push([`#unequip ${w.slot}`, { type: 'unequip', object: 'item.' + ref }]); }
    for (const o of pm.ground) if (o.take) cands.push([`#take ${o.id}`, { type: 'take', object: o.id }]);
    for (const [text, command] of cands.slice(0, 14)) {
        st.previews++;
        const snap = JSON.stringify(s);
        const p = systemPreview(s, content, command);
        if (JSON.stringify(s) !== snap) { st.mutated++; console.log('MUTATED', name, n, text); }
        if (p.ok) st.ok++; else { st.refused++; if (p.reason === 'Die Engine hat das abgelehnt.') st.generic++; }
        const c = structuredClone(base);
        c.push({ mes: text, is_user: true, is_system: false, extra: {} });
        const calls = [];
        const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([], calls, { strict: false }) });
        const res = (rec(c.at(-1))?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => e.d);
        const did = res.length && res.every((x) => x.status === 'resolved' && !x.done) ;
        if (did !== p.ok || calls.length) {
            st.mismatch++;
            const key = `${command.type}|${p.ok}|${p.reason}|${res.map((x) => x.status + ':' + x.reason).join(',')}`;
            if (!seen.has(key)) { seen.add(key); console.log(`MISMATCH ${name}@${n} ${text}: preview ${p.ok ? 'ok' : 'refused "' + p.reason + '"'} | real: action=${r.action} res=${JSON.stringify(res)} calls=[${calls}] panel=${String(r.panels?.[0] || '').replace(/\n/g, ' ').slice(0, 160)}`); }
        }
    }
}
console.log(JSON.stringify(st));
// every handler through previewCommand with empty or plausible arguments: which throw, which change the state?
const s = foldChat(SC.s08_handel.chat, 47).state;
const item = Object.values(s.objects).find((o) => o.holder?.entity === 'pc')?.id, npc = s.scene.present.find((x) => x !== 'pc'), q = Object.values(s.quests).find((x) => x.status === 'active')?.id;
const args = { go: { to: 'loc.alderwatch' }, 'journey.continue': {}, activity: { kind: 'search', what: 'the hall' }, take: { object: item }, drop: { object: item }, give: { object: item, to: npc }, use: { object: item, qty: 1 }, pay: { to: npc, amount_cp: 5 }, buy: { what: 'a rope', from: npc }, sell: { object: item, to: npc }, 'offer.accept': { offer: 'offer.none' }, 'offer.decline': { offer: 'offer.none' }, 'quest.accept': { quest: q }, 'quest.turn_in': { quest: q }, 'quest.abandon': { quest: q }, 'board.read': { rank: null }, equip: { object: item }, unequip: { object: 'item.starter_arcane_staff_r2' }, party: { act: 'wait', who: npc }, 'intent.set': { goal: 'x' }, 'intent.drop': {}, 'guild.register': {}, 'guild.promote': {}, 'passive.accept': {}, 'passive.decline': {}, 'development.accept': {}, 'development.decline': {} };
for (const type of COMMAND_TYPES) {
    const snap = JSON.stringify(s);
    let out;
    try { const r = previewCommand(s, content, { type, ...(args[type] || {}) }); out = `${r.status}${r.reason ? ' (' + r.reason + ')' : ''} events=${r.events.length}`; } catch (e) { out = `THREW ${e.message.slice(0, 120)}`; }
    console.log(`  previewCommand ${type.padEnd(20)} -> ${out}${JSON.stringify(s) !== snap ? '  STATE CHANGED' : ''}`);
}
