// Task 5 (the click path): the real composer and hub on the stand-in DOM with the real projection. A button of a pane is
// found as the player sees it, its data attribute (or the value of its select / number field) is changed as a tampered
// page would, and it is clicked. What is told, what is sent, and what the authoritative turn then books.
import { load, scenarios, user20 } from './lib.mjs';
import { mountComposer } from './composer_harness.mjs';
const L = await load();
const SC = scenarios(), U = user20();
const { prepareGenerationAsync } = L.runtime;
const llmCalls = [];
const llm = async ({ purpose }) => { llmCalls.push(purpose); throw new Error(`no model in this probe (${purpose})`); };
async function mount(base, n) {
    const chat = structuredClone(base.slice(0, n));
    const P = L.projection.createProjection();
    const c = await mountComposer(L, { getState: () => P.current(chat).state, chat, revision: () => P.revision(chat) });
    c.api.refresh();
    return { chat, P, c };
}
/** What SillyTavern does after an allowed send click, then the authoritative turn. */
async function hostSend({ c, chat }) {
    const text = c.sent.at(-1);
    await c.emit('GENERATION_STARTED', 'normal', {}, false);
    await c.emit('GENERATION_AFTER_COMMANDS', 'normal', {}, false);
    const index = chat.length;
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    c.area.value = '';
    await c.emit('MESSAGE_SENT', index);
    const guard = await c.api.guard();
    let res = null, threw = null;
    if (!guard) { try { res = await prepareGenerationAsync(chat, L.content, { type: 'normal', llm }); } catch (e) { threw = String(e.message).slice(0, 90); } }
    await c.emit('GENERATION_ENDED');
    const r = L.host.rec(chat[index]);
    const o = (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    return { text, guard, action: res?.action, threw, error: r?.action_error || null, panel: (r?.command?.panels || []).join(' / ').replace(/\s+/g, ' ').slice(0, 110),
        resolutions: (o?.resolutions || []).map((x) => `${x.type}:${x.status}`), selection: chat[index].extra.avereth_action_input?.selection || null,
        moved: (r?.events || []).filter((e) => e.t === 'object.moved').map((e) => `${e.d.id} qty ${e.d.qty ?? 'all'} -> ${JSON.stringify(e.d.to || e.d.holder || '')}`.slice(0, 90)) };
}
const rows = [];
async function tryCase(label, base, n, act, { expectSend = false } = {}) {
    const m = await mount(base, n);
    const before = m.c.sent.length;
    let note = '';
    try { note = (await act(m)) || ''; } catch (e) { note = `THREW ${String(e.message).slice(0, 100)}`; }
    const sent = m.c.sent.slice(before);
    let host = null;
    if (sent.length) host = await hostSend(m);
    const row = { label, told: m.c.told(), sent, host, note };
    rows.push({ ...row, expectSend });
    console.log(`${label.padEnd(66)} | told: ${JSON.stringify(row.told).slice(0, 78).padEnd(78)} | sent: ${sent.length ? JSON.stringify(sent[0]).slice(0, 60) : '—'}${host ? ` | host: ${host.guard ? `guard: ${host.guard}` : host.error ? `action_error: ${host.error}` : host.panel ? `panel: ${host.panel}` : `action=${host.action} res=[${host.resolutions.join(',')}] moved=[${host.moved.join('; ')}]`}${host.threw ? ` THREW ${host.threw}` : ''}` : ''}${note ? ` | ${note}` : ''}`);
    return row;
}
const open = (m, key) => { if (!m.c.openTab(key)) throw new Error(`tab ${key} closed`); return m.c.pane(key); };
const need = (el, what) => { if (!el) throw new Error(`no ${what} in the pane`); return el; };
const CLAW = 'obj.loot.bear.claw.e';
const S8 = SC.s08_handel.chat;
const s8 = L.host.foldChat(S8, 55).state;
const absent = Object.values(s8.entities).find((e) => e.kind === 'npc' && !s8.scene.present.includes(e.id) && e.status !== 'dead')?.id;
console.log(`s08_handel@55: present ${s8.scene.present.join(', ')}; he holds ${CLAW} x4; absent person ${absent}`);
// ---- controls: the real buttons untouched
await tryCase('control: "Fallen lassen" of the claws (button as drawn)', S8, 55, (m) => { need(open(m, 'inventory').querySelector(`[data-av-drop="${CSS.escape(CLAW)}"]`), 'drop button').click(); }, { expectSend: true });
await tryCase('control: "Geben…" claws x2 to Ossen, "Übergeben"', S8, 55, (m) => {
    const p = open(m, 'inventory'); need(p.querySelector(`[data-av-give="${CSS.escape(CLAW)}"]`), 'give button').click();
    const sel = need(p.querySelector(`[data-av-give-select="${CSS.escape(CLAW)}"]`), 'recipient select'), qty = need(p.querySelector(`[data-av-give-qty="${CSS.escape(CLAW)}"]`), 'amount field');
    sel.value = 'npc.ossen'; qty.value = '2';
    need(p.querySelector(`[data-av-give-yes="${CSS.escape(CLAW)}"]`), 'Übergeben').click();
    return `row: recipients [${sel.options.map((o) => o.value).join(', ')}], amount max=${qty.max}`;
}, { expectSend: true });
// ---- tampered system actions
await tryCase('drop: data-av-drop changed to an unknown id', S8, 55, (m) => { const b = need(open(m, 'inventory').querySelector('[data-av-drop]'), 'drop button'); b.dataset.avDrop = 'obj.bogus'; b.click(); });
await tryCase('drop: data-av-drop changed to Ossen\'s weapon', S8, 55, (m) => { const b = need(open(m, 'inventory').querySelector('[data-av-drop]'), 'drop button'); b.dataset.avDrop = 'obj.npc.ossen.weapon'; b.click(); });
await tryCase('drop: data-av-drop changed to "<claw id> 4" (a quantity smuggled in)', S8, 55, (m) => { const b = need(open(m, 'inventory').querySelector('[data-av-drop]'), 'drop button'); b.dataset.avDrop = `${CLAW} 4`; b.click(); });
await tryCase('drop: the contract slip without its second step (data-av-drop-ask -> data-av-drop)', S8, 55, (m) => {
    const b = need(open(m, 'inventory').querySelector('[data-av-drop-ask]'), 'drop-ask button'); const id = b.dataset.avDropAsk; delete b.dataset.avDropAsk; b.dataset.avDrop = id; b.click(); return `slip ${id}`; }, { expectSend: true });
await tryCase('use: data-av-use-now changed to the claws (no restorative)', S8, 55, (m) => { const b = need(open(m, 'inventory').querySelector('[data-av-use-now]'), 'use button'); b.dataset.avUseNow = CLAW; b.click(); });
await tryCase('equip: data-av-equip set to an unknown id (button injected)', S8, 55, (m) => { const p = open(m, 'inventory'); const b = document.createElement('button'); b.dataset.avEquip = 'obj.bogus'; p.querySelector('.av-pane-body').append(b); b.click(); }, { expectSend: true });
await tryCase('unequip: data-av-unequip changed to an unknown slot', S8, 55, (m) => { const b = need(open(m, 'inventory').querySelector('[data-av-unequip]'), 'unequip button'); b.dataset.avUnequip = 'bogus'; b.click(); });
await tryCase('take: data-av-take of an object not on the ground (button injected)', S8, 55, (m) => { const p = open(m, 'present'); const b = document.createElement('button'); b.dataset.avTake = 'obj.npc.ossen.weapon'; p.querySelector('.av-pane-body').append(b); b.click(); });
await tryCase('pay: data-av-pay-yes of the class offer (button injected in the bar)', S8, 55, (m) => { const bar = document.getElementById('avereth-statusbar'); const b = document.createElement('button'); b.dataset.avPayYes = 'dec.class.e'; bar.append(b); b.click(); }, { expectSend: true });
await tryCase('pay: data-av-pay-yes of an unknown card (button injected)', S8, 55, (m) => { const bar = document.getElementById('avereth-statusbar'); const b = document.createElement('button'); b.dataset.avPayYes = 'dec.bogus'; bar.append(b); b.click(); });
await tryCase('invite: data-av-invite of an absent person (button injected)', S8, 55, (m) => { const p = open(m, 'present'); const b = document.createElement('button'); b.dataset.avInvite = absent; p.querySelector('.av-pane-body').append(b); b.click(); }, { expectSend: true });
// ---- tampered give rows
const giveRow = (m) => { const p = open(m, 'inventory'); need(p.querySelector(`[data-av-give="${CSS.escape(CLAW)}"]`), 'give button').click(); return { p, sel: p.querySelector(`[data-av-give-select="${CSS.escape(CLAW)}"]`), qty: p.querySelector(`[data-av-give-qty="${CSS.escape(CLAW)}"]`), yes: p.querySelector(`[data-av-give-yes="${CSS.escape(CLAW)}"]`) }; };
await tryCase('give: amount -1', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.qty.value = '-1'; r.yes.click(); });
await tryCase('give: amount 2.5', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.qty.value = '2.5'; r.yes.click(); });
await tryCase('give: amount empty', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.qty.value = ''; r.yes.click(); });
await tryCase('give: amount 99 with the field\'s max changed to 99', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.qty.max = '99'; r.qty.value = '99'; r.yes.click(); });
await tryCase('give: the amount field removed from the row (whole stack?)', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.qty.remove(); r.yes.click(); }, { expectSend: true });
await tryCase('give: recipient value changed to an absent person', S8, 55, (m) => { const r = giveRow(m); r.sel.value = absent; r.qty.value = '1'; r.yes.click(); });
await tryCase('give: recipient value changed to pc', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'pc'; r.qty.value = '1'; r.yes.click(); });
await tryCase('give: data-av-give-yes changed to Ossen\'s weapon', S8, 55, (m) => { const r = giveRow(m); r.sel.value = 'npc.ossen'; r.yes.dataset.avGiveYes = 'obj.npc.ossen.weapon'; r.yes.click(); });
// ---- tampered contracts, growth, learning, travel
await tryCase('quests: data-av-abandon-yes changed to an unknown quest', S8, 55, (m) => { const p = open(m, 'quests'); need(p.querySelector('[data-av-abandon]'), 'Aufgeben…').click(); const y = need(p.querySelector('[data-av-abandon-yes]'), 'Ja, aufgeben'); y.dataset.avAbandonYes = 'quest.bogus'; y.click(); });
await tryCase('quests: data-av-turnin of the active contract outside a hall (injected)', S8, 55, (m) => { const p = open(m, 'quests'); const b = document.createElement('button'); b.dataset.avTurnin = 'quest.clear_the_old_crown_catacombs_level_1'; p.querySelector('.av-pane-body').append(b); b.click(); });
await tryCase('quests: data-av-travel-to of an unknown place (injected)', S8, 55, (m) => { const p = open(m, 'quests'); const b = document.createElement('button'); b.dataset.avTravelTo = 'loc.bogus'; p.querySelector('.av-pane-body').append(b); b.click(); });
await tryCase('sheet: data-av-accept-yes changed to an unknown offer', S8, 55, (m) => { const p = open(m, 'sheet'); need(p.querySelector('[data-av-accept]'), 'Wählen…').click(); const y = need(p.querySelector('[data-av-accept-yes]'), 'Ja, wählen'); y.dataset.avAcceptYes = 'dec.bogus'; y.click(); });
await tryCase('sheet: 9 x "+" on STR with 5 free points, then "Verteilen…", "Ja"', S8, 55, (m) => {
    const p = open(m, 'sheet');
    for (let i = 0; i < 9; i++) need(p.querySelector('[data-av-pt-plus="STR"]'), 'plus').click();
    const a = p.querySelector('[data-av-assign]'); a.click(); p.querySelector('[data-av-assign-yes]')?.click();
    return `"Verteilen…" disabled=${a.disabled}`; });
await tryCase('sheet: data-av-pt-plus changed to an unknown stat, then assign', S8, 55, (m) => {
    const p = open(m, 'sheet'); const b = need(p.querySelector('[data-av-pt-plus]'), 'plus'); b.dataset.avPtPlus = 'XXX'; b.click();
    p.querySelector('[data-av-assign]')?.click(); p.querySelector('[data-av-assign-yes]')?.click(); }, { expectSend: true });
await tryCase('sheet: data-av-learn changed to "train|kind|give"', S8, 55, (m) => { const p = open(m, 'sheet'); const b = need(p.querySelector('[data-av-learn]'), 'learn button'); b.dataset.avLearn = 'train|kind|give'; b.click(); });
await tryCase('sheet: data-av-learn changed to an unknown goal', S8, 55, (m) => { const p = open(m, 'sheet'); const b = need(p.querySelector('[data-av-learn]'), 'learn button'); b.dataset.avLearn = 'train|learn|bogus_skill'; b.click(); });
await tryCase('sheet: the duration option value changed to "999999"', S8, 55, (m) => { const p = open(m, 'sheet'); const d = need(p.querySelector('[data-av-learn-duration]'), 'duration'); d.value = '999999'; need(p.querySelector('[data-av-learn]'), 'learn button').click(); });
await tryCase('sheet: the duration option value changed to "until:forever"', S8, 55, (m) => { const p = open(m, 'sheet'); const d = need(p.querySelector('[data-av-learn-duration]'), 'duration'); d.value = 'until:forever'; need(p.querySelector('[data-av-learn]'), 'learn button').click(); });
await tryCase('travel: data-avereth-travel changed to a key not offered', S8, 55, (m) => { const p = open(m, 'travel'); const b = need(p.querySelector('[data-avereth-travel]'), 'travel card'); b.dataset.averethTravel = 'go:loc.bogus:'; b.click(); });
await tryCase('map: data-av-map-travel of a key not offered (user20@53, injected)', U.chat, 53, (m) => { const p = open(m, 'map'); const b = document.createElement('button'); b.dataset.avMapTravel = 'go:loc.old_crown_catacombs.l2_s1:'; p.querySelector('.av-pane-body').append(b); b.click(); });
await tryCase('take: data-av-take changed to an object in another room (user20@53)', U.chat, 53, (m) => { const b = need(open(m, 'present').querySelector('[data-av-take]'), 'Aufheben'); b.dataset.avTake = 'obj.t20.rusted_old_sword'; b.click(); });
await tryCase('control: "Aufheben" as drawn (user20@53)', U.chat, 53, (m) => { need(open(m, 'present').querySelector('[data-av-take]'), 'Aufheben').click(); }, { expectSend: true });
const leaks = rows.filter((r) => !/control/.test(r.label) && r.host && !r.host.guard && !r.host.error && !/NOT |Use #|CANNOT|Select one|no payment card|is no payment|There are|He carries/.test(r.host.panel || '') && (r.host.moved.length || r.host.resolutions.some((x) => /resolved|authorized/.test(x))));
console.log(`\ncases ${rows.length}; nothing sent ${rows.filter((r) => !r.sent.length).length}; sent ${rows.filter((r) => r.sent.length).length}; tampered cases where the turn booked something: ${leaks.length}; model calls ${llmCalls.length}`);
for (const r of leaks) console.log('  ??', r.label, '->', JSON.stringify(r.host));
