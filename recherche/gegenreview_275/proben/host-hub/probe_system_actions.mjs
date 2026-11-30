// Q1–Q3: the system actions of the hub (F2) on the real index.js: what is written, what is sent, which lock answers,
// what happens to the player's own text, a double click, a click while a turn runs and while the world reading runs.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, U20, quietLlm, out, check, done } from './harness/lib.mjs';

const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';
let holdNarration = null, holdExtract = null;
const gate = () => { let open; const p = new Promise((r) => { open = r; }); return { p, open }; };
const host = await bootHost({ engineDir: ENGINE, chats: { ground: U20.slice(0, 25), market: SC.s07_kampf.chat.slice(0, 25) }, current: 'ground',
    llm: quietLlm({ extract: async () => { if (holdExtract) await holdExtract.p; return JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }); } }),
    narrate: async () => { if (holdNarration) await holdNarration.p; return 'He waits a moment. Nothing else happens.'; } });
const { snap, delta, click } = ui(host);

// ---- A: own text in the input, then "Aufheben": nothing written, nothing sent, the text stays
await host.openPane('present');
host.type('I look at the old sword first.');
let a = snap();
out('A click', await click(`[data-av-take="${SWORD}"]`));
let b = snap();
check('A own text: a system action is refused, the text stays, nothing is sent', b.input === 'I look at the old sword first.' && b.gens === a.gens && b.len === a.len && /Eingabetext zuerst senden oder leeren/.test(b.status), JSON.stringify(delta(a, b)));

// ---- B: whitespace only counts as empty (the command replaces it)
host.type('');
// ---- C: a double click (two calls in one task, then one after the microtasks of the first): one message
a = snap();
const btn = host.$(`[data-av-take="${SWORD}"]`);
btn.click(); btn.click();
await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
host.$(`[data-av-take="${SWORD}"]`)?.click();
await host.idle();
b = snap();
out('C delta', delta(a, b));
check('C double click: exactly one #take message, one panel, no model call', b.user === a.user + 1 && b.len === a.len + 2 && b.calls === a.calls && b.lastUser.mes === `#take ${SWORD}` && b.lastUser.system === true && b.aborted === a.aborted + 1 && b.input === '');
check('C the sword is his after the fold', globalThis.averethProjection.verify() === true && /Rusted|rusted|sword/i.test(host.pane('inventory') ? (await host.openPane('inventory')).textContent : ''));
out('C status after', host.status());

// ---- D: a click while the narration of a typed message runs ("Erzählung läuft."), panes stay readable
await host.openChat('market'); await host.idle();
holdNarration = gate();
host.type('I look around the market.');
host.enter();
for (let i = 0; i < 100 && !host.state.stopShown; i++) await host.settle(5);
for (let i = 0; i < 100 && host.narrated === 0; i++) await host.settle(5);
await host.settle(30);
a = snap();
const invOpen = (await host.openPane('inventory')).open;
out('D click use', await click(`[data-av-use-now="${RATION}"]`));
const dUse = snap();
out('D click unequip', await click('[data-av-unequip="weapon"]'));
b = snap();
check('D during the narration: pane readable, system actions refused with "Erzählung läuft.", nothing written or sent', invOpen && /Erzählung läuft/.test(dUse.status) && /Erzählung läuft/.test(b.status) && b.input === '' && b.gens === a.gens && b.len === a.len, `${dUse.status} | ${b.status}`);
// ---- E: the reply arrives, the world reading runs: locked with the host's text
holdExtract = gate();
holdNarration.open(); holdNarration = null;
for (let i = 0; i < 200 && !host.calls.some((c) => c.purpose === 'extract'); i++) await host.settle(5);
await host.settle(30);
a = snap();
out('E click use', await click(`[data-av-use-now="${RATION}"]`));
b = snap();
check('E during the world reading: refused with "Weltabgleich läuft", nothing written or sent', /Weltabgleich läuft/.test(b.status) && b.input === '' && b.gens === a.gens && b.len === a.len, b.status);
holdExtract.open(); holdExtract = null;
await host.idle();
out('E after', host.status());

// ---- F: now free: use the ration (system action), then unequip, equip again: no model call, no narration
a = snap();
await host.openPane('inventory');
out('F use', await click(`[data-av-use-now="${RATION}"]`)); await host.idle();
const f1 = snap();
await host.openPane('inventory');
out('F unequip', await click('[data-av-unequip="weapon"]')); await host.idle();
const f2 = snap();
await host.openPane('inventory');
const eq = host.$('[data-av-equip]')?.dataset.avEquip;
out('F equip', await click('[data-av-equip]')); await host.idle();
b = snap();
check('F three system actions: three # messages, no model call, no narration', b.user === a.user + 3 && b.calls === a.calls && b.narrated === a.narrated && f1.lastUser.mes === `#use ${RATION}` && f2.lastUser.mes === '#unequip weapon' && b.lastUser.mes === `#equip ${eq}`, JSON.stringify([f1.lastUser.mes, f2.lastUser.mes, b.lastUser.mes]));
check('F the pane stays open after a system action and shows the new state', host.pane('inventory').open === true && !host.$(`[data-av-use-now="${RATION}"]`));

// ---- G: an existing draft (travel), then a system action: refused before anything is written
await host.openPane('travel');
const opt = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
opt.click(); await host.settle(5);
a = snap();
await host.openPane('inventory');
out('G click unequip', await click('[data-av-unequip]'));
b = snap();
check('G a draft is chosen: the system action is refused, the draft stays', a.chip && b.chip === a.chip && /Vorbereitete Aktion zuerst senden oder entfernen/.test(b.status) && b.input === '' && b.gens === a.gens, `${a.chip} | ${b.status}`);
host.$('#avereth-action-clear').click(); await host.settle(5);
check('G "Entfernen" removes the draft and leaves the input alone', host.chip() === null && host.textarea.value === '');

// ---- H: a # command typed by the player, then a system action: refused (the typed command stays)
host.type('#status');
a = snap();
out('H click', await click('[data-av-unequip]'));
b = snap();
check('H own # command in the input: refused, the command stays', b.input === '#status' && b.gens === a.gens && /Eingabetext zuerst senden oder leeren/.test(b.status));
host.type('');

out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 2).join(' | ')]));
out('toasts', host.toasts);
done();
process.exit(0);
